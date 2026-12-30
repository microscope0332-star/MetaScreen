import {randomUUID} from 'node:crypto';
import {summarizeWorkload} from '../../packages/moonbit-core/screening.generated.mjs';
import {compileCriteria} from '@metascreen/moonbit-core';
import {transaction} from '@metascreen/database';
import {audit} from '../../packages/database/hybrid.mjs';
import {readVersion,documentInfo} from '../../packages/database/criteria.mjs';
import {domainPlan} from './initial-protocol.mjs';
import {priorityPlan} from './initial-priority.mjs';
import {hash,sha,profileOf} from './batch-cache.mjs';

export function getJob(db,project,id) {
  const row=db.prepare(`SELECT j.id,j.status,j.created_at,j.criteria_version_id,b.* FROM screening_jobs j
    JOIN batch_settings b ON j.id=b.job_id WHERE j.project_id=? AND j.id=?`).get(project,id);
  if(!row) throw Error('not_found');
  return row;
}
export function context(db,config,adapter) {
  const version=readVersion(db,config.documentId,config.version);
  if(version.status!=='locked') throw Error('version_not_locked');
  if(config.modelDirect&&(!config.initial||config.exclusionOnly))throw Error('invalid_screening_input');
  if(config.allStudyMinimum&&(!config.initial||!priorityPlan(version,domainPlan(version))))throw Error('unsupported_priority_protocol');
  const program=compileCriteria(version,config.scopes);
  return {version,program,config,profile:profileOf(program,adapter,config.allowModel,config.exclusionOnly,config.initial,config.allStudyMinimum,config.modelDirect)};
}
export function createBatch(db,project,body,adapter) {
  const {requestId,recordIds,allActive,batchId,callBudget,tokenBudget,...config}=body;
  const requestHash=hash(body);
  return transaction(db,()=>{
    const existing=db.prepare('SELECT job_id,request_hash FROM batch_settings WHERE project_id=? AND request_id=?').get(project,requestId);
    if(existing) {
      if(existing.request_hash!==requestHash) throw Error('request_conflict');
      return existing.job_id;
    }
    documentInfo(db,project,config.documentId);
    if(config.allowModel && !adapter?.ready) throw Error('model_unavailable');
    const {version,profile}=context(db,config,adapter);
    const id=randomUUID();
    db.prepare('INSERT INTO screening_jobs VALUES(?,?,?,?,?)').run(id,project,version.id,'QUEUED',new Date().toISOString());
    db.prepare(`INSERT INTO batch_settings(job_id,project_id,request_id,request_hash,config,profile,call_limit,token_limit)
      VALUES(?,?,?,?,?,?,?,?)`).run(id,project,requestId,requestHash,JSON.stringify(config),JSON.stringify(profile),callBudget,tokenBudget);
    const selected=recordIds?new Set(recordIds):null;
    if (selected && selected.size!==recordIds.length) throw Error('duplicate_record');
    const records=db.prepare(`SELECT id,payload FROM literature_records r WHERE project_id=?
      AND NOT EXISTS(SELECT 1 FROM literature_links WHERE project_id=r.project_id AND source_id=r.id)
      ${batchId?'AND batch_id=?':''} ${selected?'AND id IN (SELECT value FROM json_each(?))':''} ORDER BY rowid`);
    const add=db.prepare('INSERT INTO screening_job_items(project_id,job_id,record_id,content_hash) VALUES(?,?,?,?)');
    let total=0;
    for(const row of records.iterate(project,...(batchId?[batchId]:selected?[JSON.stringify(recordIds)]:[]))) {
      add.run(project,id,row.id,sha(row.payload));total++;
    }
    if(!total || (selected && total!==selected.size) || (!selected && !batchId && !allActive))throw Error('selection_invalid');
    audit(db,project,id,'created',{total,criteriaVersionId:version.id,callBudget,tokenBudget});
    return id;
  });
}

// All state transitions run under the same write lock as claims, leases and reservations.
export function transition(db,job,status,reason=null) {
  const now=Date.now(),active=['RUNNING','CANCELLING'].includes(status);
  db.prepare('UPDATE screening_jobs SET status=? WHERE id=?').run(status,job.id);
  db.prepare(`UPDATE batch_settings SET reason=?,elapsed=elapsed+max(0,?-coalesce(active_since,?)),active_since=?
    WHERE job_id=?`).run(reason,now,now,active?now:null,job.id);
  audit(db,job.project_id,job.id,status,{reason});
}
export function finish(db,job) {
  if(!['RUNNING','CANCELLING','PAUSED'].includes(job.status)) return;
  const has=status=>db.prepare('SELECT 1 FROM screening_job_items WHERE job_id=? AND status=? LIMIT 1').get(job.id,status);
  if(has('RUNNING') || has('QUEUED'))return;
  transition(db,job,job.status==='CANCELLING'?'CANCELLED':has('FAILED')?'COMPLETED_WITH_ERRORS':'COMPLETED');
}
export function control(db,project,id,action,limits={}) {
  transaction(db,()=>{
    const job=getJob(db,project,id);
    const allowed={start:['QUEUED'],pause:['RUNNING'],resume:['PAUSED'],cancel:['QUEUED','PAUSED','RUNNING','FAILED'],
      retry:['COMPLETED_WITH_ERRORS','FAILED']};
    if(!Object.hasOwn(allowed,action) || !allowed[action].includes(job.status)) throw Error('invalid_transition');
    if(action==='cancel') {
      transition(db,job,'CANCELLING');
      db.prepare("UPDATE screening_job_items SET status='CANCELLED' WHERE job_id=? AND status='QUEUED'").run(id);
      finish(db,{...job,status:'CANCELLING'});
      return;
    }
    if(action==='pause')return transition(db,job,'PAUSED','user');
    if(action==='retry') {
      db.prepare("UPDATE screening_job_items SET status='QUEUED',retries=0,available=0 WHERE job_id=? AND status='FAILED'").run(id);
      audit(db,project,id,'retry_failed');
    }
    if(Object.keys(limits).length) {
      const calls=limits.callBudget??job.call_limit,tokens=limits.tokenBudget??job.token_limit;
      if(calls<job.calls || tokens<job.charged)throw Error('budget_too_low');
      db.prepare('UPDATE batch_settings SET call_limit=?,token_limit=? WHERE job_id=?').run(calls,tokens,id);
      audit(db,project,id,'budget_changed',{calls,tokens});
    }
    transition(db,job,'RUNNING');
  });
}
export function progress(db,project,id) {
  // Keep job counters, item states and call totals on one WAL read snapshot.
  db.exec('BEGIN');
  try {return readProgress(db,project,id);}
  finally {if(db.isTransaction)db.exec('ROLLBACK');}
}
function readProgress(db,project,id) {
  const job=getJob(db,project,id);
  const counts=db.prepare(`SELECT count(*) total,count(i.decision_id) succeeded,
    count(*) FILTER(WHERE i.status='FAILED') failed,count(*) FILTER(WHERE i.status='CANCELLED') cancelled,
    count(*) FILTER(WHERE i.status='RUNNING') running,count(*) FILTER(WHERE i.status='QUEUED') queued,
    count(*) FILTER(WHERE i.deterministic=1 OR
      (i.cache_hit IS NULL AND d.snapshot->>'$.model.skip'='local_label')) deterministic,
    count(*) FILTER(WHERE i.cache_hit='facts') factHits,count(*) FILTER(WHERE i.cache_hit='decision') decisionHits,
    count(*) FILTER(WHERE d.snapshot->>'$.decision.status'='KEEP') keep,
    count(*) FILTER(WHERE d.snapshot->>'$.decision.status'='EXCLUDE_SUGGESTED') exclude,
    count(*) FILTER(WHERE d.snapshot->>'$.decision.status'='REVIEW_REQUIRED') review,
    count(*) FILTER(WHERE d.snapshot->>'$.triage.action'='fulltext' AND d.snapshot->>'$.decision.status'='REVIEW_REQUIRED') deferredReview,
    count(*) FILTER(WHERE d.snapshot->>'$.triage.action'='review') initialReview
    FROM screening_job_items i LEFT JOIN screening_decisions d ON d.id=i.decision_id WHERE i.job_id=?`).get(id);
  const usage=db.prepare(`SELECT coalesce(sum(input),0) inputTokens,coalesce(sum(output),0) outputTokens,
    count(DISTINCT a.item_id) modelItems,count(*) FILTER(WHERE c.status='ok') validCalls,
    count(*) FILTER(WHERE c.status='schema') schemaErrors,count(*) FILTER(WHERE input IS NULL) unknownUsage,count(*) FILTER(WHERE c.status='UNCERTAIN') uncertain
    FROM model_calls c JOIN screening_attempts a ON c.attempt_id=a.id WHERE c.job_id=?`).get(id);
  // Repeat calls and resumed attempts count once per completed record.
  // A failed request or a cached decision cannot prove online screening.
  const live=db.prepare(`WITH valid AS (
    SELECT DISTINCT a.item_id FROM model_calls c JOIN screening_attempts a ON a.id=c.attempt_id
    WHERE c.job_id=? AND c.status='ok')
    SELECT count(*) FILTER(WHERE d.snapshot->>'$.decision.status'='KEEP') keep,
      count(*) FILTER(WHERE d.snapshot->>'$.decision.status'='EXCLUDE_SUGGESTED') exclude,
      count(*) FILTER(WHERE d.snapshot->>'$.decision.status'='REVIEW_REQUIRED') review
    FROM valid v JOIN screening_job_items i ON i.id=v.item_id
    JOIN screening_decisions d ON d.id=i.decision_id WHERE i.job_id=? AND i.cache_hit IS NULL`).get(id,id);
  const {total,failed,keep,exclude,review}=counts;
  const workload=JSON.parse(summarizeWorkload(JSON.stringify({total,failed,decisions:{keep,exclude,review},live})));
  const processed=counts.succeeded+counts.failed;
  return {id,status:job.status,reason:job.reason,createdAt:job.created_at,criteriaVersionId:job.criteria_version_id,
    config:JSON.parse(job.config),profile:JSON.parse(job.profile),...counts,workload,processed,unprocessed:counts.total-processed,
    cacheHitRate:counts.succeeded?(counts.factHits+counts.decisionHits)/counts.succeeded:0,
    calls:job.calls,callBudget:job.call_limit,tokenBudget:job.token_limit,charged:job.charged,
    ...usage,tokens:usage.inputTokens+usage.outputTokens,
    durationMs:job.elapsed+(job.active_since===null?0:Math.max(0,Date.now()-job.active_since))};
}
export function summary(db,project) {
  const versions=db.prepare(`SELECT j.criteria_version_id criteriaVersionId,count(DISTINCT j.id) jobs,
    count(i.id) items,count(i.decision_id) succeeded,count(*) FILTER(WHERE i.status='FAILED') failed
    FROM screening_jobs j JOIN screening_job_items i ON j.id=i.job_id WHERE j.project_id=? GROUP BY j.criteria_version_id`).all(project);
  return {totalJobs:versions.reduce((n,r)=>n+r.jobs,0),versions};
}
