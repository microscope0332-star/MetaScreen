import {randomUUID} from 'node:crypto';
import {transaction} from './index.mjs';

export function audit(db,project,job,event,details={}) {
  db.prepare('INSERT INTO audit_logs(project_id,job_id,at,event,details) VALUES(?,?,?,?,?)')
    .run(project,job,Date.now(),event,JSON.stringify(details));
}

// Called inside the transaction that commits the job or completes its leased item.
export function appendDecision(db,job,snapshot,at=new Date().toISOString()) {
  const {record,version,decision}=snapshot,id=randomUUID();
  const previous=db.prepare(`SELECT d.id,d.criteria_version_id,d.snapshot FROM screening_decisions d INDEXED BY decision_record
    CROSS JOIN criteria_versions v ON v.id=d.criteria_version_id WHERE d.record_id=? AND
    v.document_id=(SELECT document_id FROM criteria_versions WHERE id=?) AND v.version<=? AND d.snapshot IS NOT NULL
    ORDER BY d.rowid DESC LIMIT 1`).get(record.id,version.id,version.version);
  let difference=null;
  if(previous) {
    const old=JSON.parse(previous.snapshot).decision;
    const before=new Map(old.evaluations.map(e=>[e.criterionId,e]));
    const after=new Map(decision.evaluations.map(e=>[e.criterionId,e]));
    const changes=[];
    for(const key of new Set([...before.keys(),...after.keys()])) {
      const first=before.get(key)??null,last=after.get(key)??null;
      if(JSON.stringify(first)!==JSON.stringify(last)) changes.push({criterionId:key,before:first,after:last});
    }
    difference={decisionId:previous.id,criteriaVersionId:previous.criteria_version_id,
      from:old.status,to:decision.status,changes,previousPrimaryReason:old.primaryReason};
  }
  const saved={...snapshot,jobId:job,difference};
  db.prepare('INSERT INTO screening_decisions(id,job_id,record_id,criteria_version_id,truth,created_at,snapshot) VALUES(?,?,?,?,?,?,?)')
    .run(id,job,record.id,version.id,decision.truth,at,JSON.stringify(saved));
  const insert=db.prepare('INSERT INTO evidence_spans VALUES(?,?,?,?,?,?)');
  for (const {span,match} of decision.evidence) {
    if (match) insert.run(id+'_'+span.id,id,span.field,span.start,span.end,span.quote);
  }
  audit(db,record.projectId,job,'decision_saved',{id,recordId:record.id,status:decision.status});
  return {id,createdAt:at,...saved};
}
export function saveScreening(db,snapshot) {
  const {record,version}=snapshot;
  const job=randomUUID(),at=new Date().toISOString();
  return transaction(db,()=>{
    db.prepare('INSERT INTO screening_jobs VALUES(?,?,?,?,?)').run(job,record.projectId,version.id,'completed',at);
    return appendDecision(db,job,snapshot,at);
  });
}
export function readScreening(db,project,record,id) {
  const row=db.prepare(`SELECT d.id,d.job_id jobId,d.created_at AS createdAt,d.snapshot FROM screening_decisions d
    JOIN screening_jobs j ON d.job_id=j.id WHERE j.project_id=? AND d.record_id=? AND d.id=? AND d.snapshot IS NOT NULL`)
    .get(project,record,id);
  if (!row) throw Error('not_found');
  return {id,jobId:row.jobId,createdAt:row.createdAt,...JSON.parse(row.snapshot)};
}
export function screeningHistory(db,project,record) {
  return db.prepare(`SELECT d.id,d.created_at AS createdAt,d.criteria_version_id AS criteriaVersionId,d.job_id jobId,
    e.machine_status status,e.review_id reviewId,e.effective_status effectiveStatus,e.needs_reevaluation needsReevaluation
    FROM screening_decisions d JOIN effective_decisions e ON e.id=d.id
    WHERE e.project_id=? AND d.record_id=? AND d.snapshot IS NOT NULL ORDER BY d.rowid DESC`).all(project,record);
}
export function reviews(db,project,record,id) {
  if(!db.prepare('SELECT 1 FROM effective_decisions WHERE project_id=? AND record_id=? AND id=?').get(project,record,id))
    throw Error('not_found');
  return db.prepare('SELECT id,truth,reason,reviewer,action,primary_code primaryCode,secondary,created_at createdAt FROM human_reviews WHERE decision_id=? ORDER BY rowid').all(id);
}
export function review(db,project,record,id,{truth,reviewer,reason,previousReviewId}) {
  return transaction(db,()=>{
    const previous=reviews(db,project,record,id).at(-1);
    if((previous?.id??null)!==previousReviewId) throw Error('review_changed');
    const reviewId=randomUUID(),at=new Date().toISOString();
    db.prepare('INSERT INTO human_reviews(id,decision_id,truth,reason,created_at,reviewer) VALUES(?,?,?,?,?,?)')
      .run(reviewId,id,truth,reason,at,reviewer);
    const {job_id,effective_status}=db.prepare('SELECT * FROM effective_decisions WHERE id=?').get(id);
    audit(db,project,job_id,'human_review',{recordId:record,decisionId:id,reviewId,previousReviewId,truth});
    return {id:reviewId,effectiveStatus:effective_status};
  });
}
