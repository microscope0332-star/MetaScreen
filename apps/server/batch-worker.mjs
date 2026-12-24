import {randomUUID} from 'node:crypto';
import {transaction} from '@metascreen/database';
import {audit,appendDecision} from '../../packages/database/hybrid.mjs';
import {screenOne} from './hybrid.mjs';
import {context,getJob,transition,finish} from './batch-store.mjs';
import {sha,hash,cacheKeys,lookup,remember} from './batch-cache.mjs';

const retryable=new Set(['timeout','network','server','rate_limit','interrupted','uncertain','storage']);
const fatal=new Set(['authentication','missing_key','balance','unsafe_response']);
const known=new Set([...retryable,...fatal,'invalid_json','schema','request','refused','incomplete','invalid_record','ledger_quota',
  'call_budget','token_budget','defer','content_changed','source_merged']);
const codeOf=e=>known.has(e.message)?e.message:e.code==='ERR_SQLITE_ERROR'?'storage':'processing';
const running="status='RUNNING'";
const backoff=n=>Math.round(Math.min(60000,500*2**n)*(0.5+Math.random()*0.5));
function owned(db,item) {
  return db.prepare(`SELECT 1 FROM screening_job_items WHERE id=? AND lease=? AND ${running} AND expires>?`)
    .get(item.id,item.lease,Date.now());
}
function claim(db,job,ctx) {
  return transaction(db,()=>{
    const now=Date.now(),latest=getJob(db,job.project_id,job.id);
    if(latest.status!=='RUNNING' || latest.next_send>now)return;
    const busy=db.prepare(`SELECT count(*) n FROM screening_job_items WHERE job_id=? AND ${running}`).get(job.id).n;
    if(busy>=ctx.config.concurrency)return;
    const row=db.prepare(`SELECT id FROM screening_job_items WHERE job_id=? AND status='QUEUED'
      AND available<=? ORDER BY available,id LIMIT 1`).get(job.id,now);
    if(!row) {if(!busy)finish(db,latest);return;}
    const lease=randomUUID();
    const item=db.prepare(`UPDATE screening_job_items SET status='RUNNING',lease=?,expires=?,attempts=attempts+1
      WHERE id=? RETURNING *`).get(lease,now+ctx.config.timeoutMs+30000,row.id);
    db.prepare("INSERT INTO screening_attempts VALUES(?,?,?,?,NULL,'RUNNING')").run(lease,item.id,item.attempts,now);
    return item;
  });
}
function reserve(db,item,ctx,reserved,globalReserve) {
  transaction(db,()=>{
    const job=getJob(db,item.project_id,item.job_id),now=Date.now();
    if(!owned(db,item) || job.status!=='RUNNING' || job.next_send>now)throw Error('defer');
    if(job.calls>=job.call_limit)throw Error('call_budget');
    if(job.charged+reserved>job.token_limit) {
      if(db.prepare("SELECT 1 FROM model_calls WHERE job_id=? AND status='IN_FLIGHT'").get(job.id))throw Error('defer');
      throw Error('token_budget');
    }
    const gap=Math.ceil(1000/ctx.config.requestsPerSecond);
    db.prepare('UPDATE batch_settings SET calls=calls+1,charged=charged+?,next_send=? WHERE job_id=?')
      .run(reserved,now+gap,job.id);
    db.prepare("INSERT INTO model_calls(attempt_id,job_id,sent,status,reserved) VALUES(?,?,?,'IN_FLIGHT',?)")
      .run(item.lease,job.id,now,reserved);
    try {globalReserve();} catch {throw Error('ledger_quota');}
  });
}
function settle(db,item,result,requestHash) {
  transaction(db,()=>{
    if(!owned(db,item))throw Error('defer');
    const {status,usage,reportedModel,validationCode}=result.events[0];
    if(status==='schema' && validationCode) audit(db,item.project_id,item.job_id,'model_contract_rejected',
      {item:item.id,attempt:item.lease,code:validationCode});
    const {reserved}=db.prepare(`UPDATE model_calls SET status=?,ended=?,input=?,output=?,reported_model=?,facts=?
      WHERE attempt_id=? AND status='IN_FLIGHT' RETURNING reserved`)
      .get(status,Date.now(),usage?.input??null,usage?.output??null,reportedModel??null,
        status==='ok'?JSON.stringify(requestHash?{requestHash,value:result.value}:result.value):null,item.lease);
    if(usage) db.prepare('UPDATE batch_settings SET charged=charged+? WHERE job_id=?').run(usage.total-reserved,item.job_id);
  });
}
function endAttempt(db,item,outcome) {
  db.prepare('UPDATE screening_attempts SET outcome=?,ended=? WHERE id=?').run(outcome,Date.now(),item.lease);
}
function failItem(db,item,reason,retryAfter=0) {
  const job=getJob(db,item.project_id,item.job_id);
  const uncertain=db.prepare("UPDATE model_calls SET status='UNCERTAIN',ended=? WHERE attempt_id=? AND status='IN_FLIGHT'")
    .run(Date.now(),item.lease).changes;
  if(uncertain) {
    audit(db,item.project_id,item.job_id,'possible_duplicate_charge',{item:item.id,attempt:item.lease,cause:reason});
    reason='uncertain';
  }
  const pause=['token_budget','call_budget','ledger_quota'].includes(reason);
  const deferred=reason==='defer' || pause;
  const cancelled=job.status==='CANCELLING';
  const retry=!cancelled && retryable.has(reason) && item.retries<JSON.parse(job.config).maxRetries;
  const wait=Math.max(retryAfter,retryable.has(reason)?backoff(item.retries):50);
  const status=cancelled?'CANCELLED':retry || deferred?'QUEUED':'FAILED';
  if(reason==='rate_limit') db.prepare('UPDATE batch_settings SET next_send=max(next_send,?) WHERE job_id=?')
    .run(Date.now()+wait,job.id);
  db.prepare(`UPDATE screening_job_items SET status=?,available=?,retries=retries+?,last_error=?,lease=NULL,expires=NULL WHERE id=?`)
    .run(status,Date.now()+wait,retry?1:0,reason,item.id);
  endAttempt(db,item,reason);
  audit(db,item.project_id,job.id,'attempt_ended',{item:item.id,attempt:item.lease,reason,status,retryInMs:retry?wait:null});
  if(!cancelled && fatal.has(reason)) transition(db,job,'FAILED',reason);
  else if(job.status==='RUNNING' && pause) transition(db,job,'PAUSED',reason);
  else finish(db,job);
}
export function recoverExpired(db) {
  const expired=db.prepare(`SELECT * FROM screening_job_items WHERE ${running} AND expires<=? LIMIT 500`).all(Date.now());
  if(!expired.length)return;
  transaction(db,()=>{
    for(const item of expired) {
      if(!db.prepare('SELECT 1 FROM screening_job_items WHERE id=? AND lease=? AND expires<=?').get(item.id,item.lease,Date.now()))continue;
      const call=db.prepare('SELECT status FROM model_calls WHERE attempt_id=?').get(item.lease);
      audit(db,item.project_id,item.job_id,'lease_expired',{item:item.id,attempt:item.lease});
      failItem(db,item,call?.status==='ok'?'defer':call && call.status!=='IN_FLIGHT'?call.status:'interrupted');
    }
  });
}

async function execute(db,item,ctx,adapter) {
  let retryAfter=0;
  try {
    const row=db.prepare(`SELECT payload FROM literature_records WHERE project_id=? AND id=?
      AND NOT EXISTS(SELECT 1 FROM literature_links WHERE source_id=literature_records.id AND project_id=literature_records.project_id)`)
      .get(item.project_id,item.record_id);
    if(!row)throw Error('source_merged');
    if(sha(row.payload)!==item.content_hash)throw Error('content_changed');
    const record=JSON.parse(row.payload);
    if(record.id!==item.record_id || record.projectId!==item.project_id) throw Error('invalid_record');
    const keys=cacheKeys(ctx,item);
    const mode=ctx.config.cache;
    const hit=mode==='use' && lookup(db,item,'decision',keys.decision);
    let snapshot,kind=null,source=null,replayed=null;
    if(hit) {
      kind='decision';source=hit.source;snapshot=hit.data;
      snapshot.model={...snapshot.model,events:[],usage:{input:0,output:0,total:0,unknownAttempts:0},savedCalls:0};
      snapshot.durationMs=0;
    } else {
      let sent=false;
      const wrapper=ctx.config.allowModel?{model:adapter.model,provider:adapter.provider,async request(messages,validate) {
        // A durable response may survive a failure between extraction and decision commit.
        const cached=db.prepare(`SELECT c.facts,c.attempt_id FROM screening_attempts a JOIN model_calls c ON a.id=c.attempt_id
          WHERE a.item_id=? AND c.status='ok' AND (c.facts->>'requestHash') IS ? ORDER BY a.ordinal DESC LIMIT 1`).get(item.id,validate.requestHash??null);
        if(cached) {
          const stored=JSON.parse(cached.facts);
          const value=validate.requestHash?stored.value:stored;
          if(!validate(value))throw Error('schema');
          replayed=cached.attempt_id;
          return {value,events:[]};
        }
        // Each lease owns one durable call. Resume the second pass on a fresh
        // lease so rate limits, cancellation, budgets and crash recovery still apply.
        if(sent)throw Error('defer');
        const prior=!validate.requestHash&&mode!=='refresh' && lookup(db,item,'facts',keys.facts);
        if(prior && validate({facts:prior.data.medicalFacts})) {
          source=prior.source;kind='facts';
          return {value:{facts:prior.data.medicalFacts},events:[]};
        }
        const result=await adapter.request(messages,validate,{timeoutMs:ctx.config.timeoutMs,
          beforeSend:(n,reserveGlobal)=>reserve(db,item,ctx,n,reserveGlobal)});
        if(result.events.length) {
          retryAfter=result.events[0].retryAfterMs??0;
          settle(db,item,result,validate.requestHash);
          sent=true;
        }
        return result;
      }}:null;
      const {version,program,config:{scopes,trustedFields,allowModel}}=ctx;
      snapshot=await screenOne({record,version,program,scopes,trustedFields,allowModel,initial:ctx.config.initial,modelDirect:ctx.config.modelDirect,allStudyMinimum:ctx.config.allStudyMinimum,exclusionOnly:ctx.config.exclusionOnly,adapter:wrapper,strict:true});
    }
    snapshot.provenance={profile:ctx.profile,contentHash:item.content_hash,keys,kind,source,replayed,attempt:item.lease};
    transaction(db,()=>{
      if(!owned(db,item))return;
      const {id}=appendDecision(db,item.job_id,snapshot);
      if(!hit) remember(db,item,id,snapshot);
      const deterministic=['resolved','hard_exclusion'].includes(snapshot.model.skip) && !hit;
      db.prepare(`UPDATE screening_job_items SET status='SUCCEEDED',decision_id=?,cache_hit=?,deterministic=?,
        lease=NULL,expires=NULL,last_error=NULL WHERE id=?`).run(id,kind,Number(deterministic),item.id);
      endAttempt(db,item,'SUCCEEDED');
      finish(db,getJob(db,item.project_id,item.job_id));
    });
  } catch(e) {
    transaction(db,()=>{if(owned(db,item))failItem(db,item,codeOf(e),retryAfter);});
  }
}

export function batchWorker(db,adapter,onError) {
  const inflight=new Set(),contexts=new Map();
  let timer,immediate,closed=false,lastRecovery=0;
  function wake(delay=0) {
    if(closed)return;
    clearTimeout(timer);
    clearImmediate(immediate);
    if(!delay) immediate=setImmediate(tick);
    else timer=setTimeout(tick,delay).unref();
  }
  function tick() {
    if(closed)return;
    let delay=250;
    try {
      if(Date.now()-lastRecovery>=1000) {
        recoverExpired(db);lastRecovery=Date.now();
      }
      const jobs=db.prepare(`SELECT j.id,j.project_id,b.config,b.profile,b.next_send FROM screening_jobs j
        JOIN batch_settings b ON j.id=b.job_id WHERE j.status='RUNNING' ORDER BY j.rowid`).all();
      for(const key of contexts.keys())if(!jobs.some(j=>j.id===key))contexts.delete(key);
      for(const job of jobs) {
        if(inflight.size>=64) break;
        if(job.next_send>Date.now()) {delay=Math.min(delay,job.next_send-Date.now());continue;}
        let ctx=contexts.get(job.id);
        if(!ctx) {
          try {ctx=context(db,JSON.parse(job.config),adapter);}
          catch(e){if(e.code==='ERR_SQLITE_ERROR')throw e;}
          if(!ctx || hash(ctx.profile)!==hash(JSON.parse(job.profile)) || (ctx.config.allowModel && !adapter?.ready)) {
            transaction(db,()=>{
              const current=getJob(db,job.project_id,job.id);
              if(current.status==='RUNNING')transition(db,current,'PAUSED','profile_changed');
            });
            continue;
          }
          contexts.set(job.id,ctx);
        }
        for(let i=0;i<ctx.config.concurrency && inflight.size<64;i++) {
          const item=claim(db,job,ctx);
          if(!item) break;
          const task=execute(db,item,ctx,adapter).catch(onError).finally(()=>{inflight.delete(task);wake();});
          inflight.add(task);
          delay=Math.min(delay,Math.ceil(1000/ctx.config.requestsPerSecond));
        }
      }
    } catch(e) {onError(e);delay=1000;}
    wake(Math.max(1,delay));
  }
  return {
    start(){
      recoverExpired(db);
      transaction(db,()=>{
        const jobs=db.prepare(`SELECT j.* FROM screening_jobs j JOIN batch_settings b ON b.job_id=j.id
          WHERE j.status IN ('RUNNING','CANCELLING')`).all();
        for(const job of jobs) {
          audit(db,job.project_id,job.id,'startup_observed',{status:job.status});
          finish(db,job);
        }
      });
      wake();
    },
    wake,
    async stop(){closed=true;clearTimeout(timer);clearImmediate(immediate);await Promise.allSettled(inflight);}
  };
}
