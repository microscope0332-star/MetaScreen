import {batchSchemas} from '@metascreen/shared-schema';
import {ScreeningValidationError} from '@metascreen/moonbit-core';
import {reviews,review} from '../../packages/database/hybrid.mjs';
import {getJob,createBatch,progress,control,summary} from './batch-store.mjs';
import {batchWorker} from './batch-worker.mjs';

const base='/api/projects/:project',root=base+'/screening-jobs',job=root+'/:job';
const reviewPath=base+'/literature/:record/screenings/:run/reviews';
const bad=new Set(['unsupported_priority_protocol','selection_invalid','duplicate_record','invalid_request','invalid_screening_input']);
const conflict=new Set(['budget_too_low','request_conflict','invalid_transition','review_changed','version_not_locked','model_unavailable']);
function page({limit='50',offset='0'}) {
  if(!/^[1-9]\d{0,2}$/.test(limit) || +limit>200 || !/^\d{1,9}$/.test(offset))throw Error('invalid_request');
  return [+limit,+offset];
}
export async function batchRoutes(app,{db,adapter}) {
  const worker=batchWorker(db,adapter,()=>app.log.error('batch_storage_or_worker_error'));
  app.addHook('onReady',async()=>worker.start());
  app.addHook('onClose',async()=>worker.stop());
  app.setErrorHandler((error,req,reply)=>{
    const code=error instanceof ScreeningValidationError?'invalid_screening_input':error.message;
    const status=bad.has(code)?400:conflict.has(code)?409:code==='not_found'?404:null;
    if(!status)throw error;
    return reply.code(status).send({error:{code,requestId:req.id}});
  });
  app.addHook('preHandler',async req=>{
    const {project,job}=req.params;
    if(!db.prepare('SELECT 1 FROM projects WHERE id=?').get(project))throw Error('not_found');
    if(job)getJob(db,project,job);
  });
  app.post(root,{bodyLimit:6*1024*1024,schema:{body:batchSchemas.create}},async(req,reply)=>{
    const {project}=req.params;
    if(['allActive','batchId','recordIds'].filter(k=>Object.hasOwn(req.body,k)).length!==1)throw Error('selection_invalid');
    const id=createBatch(db,project,req.body,adapter);
    return reply.code(201).send(progress(db,project,id));
  });
  app.get(root,req=>db.prepare(`SELECT j.id,j.status,j.created_at createdAt,j.criteria_version_id criteriaVersionId,b.reason
    FROM screening_jobs j JOIN batch_settings b ON j.id=b.job_id WHERE j.project_id=? ORDER BY j.rowid DESC LIMIT ? OFFSET ?`)
    .all(req.params.project,...page(req.query)));
  app.get(root+'/stats',req=>summary(db,req.params.project));
  app.get(job,req=>progress(db,req.params.project,req.params.job));
  for(const action of ['start','pause','resume','cancel','retry']) {
    app.post(job+'/'+action,async req=>{
      const {project,job}=req.params,body=req.body??{};
      if(typeof body!=='object' || Array.isArray(body) || Object.entries(body).some(([k,v])=>
        !['resume','retry'].includes(action) || !Object.hasOwn(batchSchemas.budget.properties,k) ||
        !Number.isSafeInteger(v) || v<0 || v>batchSchemas.budget.properties[k].maximum))throw Error('invalid_request');
      control(db,project,job,action,body);
      worker.wake();
      return progress(db,project,job);
    });
  }
  app.get(job+'/items',req=>{
    const {status}=req.query;
    if(status!==undefined && !['QUEUED','RUNNING','SUCCEEDED','FAILED','CANCELLED'].includes(status))throw Error('invalid_request');
    return db.prepare(`SELECT i.id,i.record_id recordId,i.status,i.attempts,i.retries,i.last_error lastError,
      i.content_hash contentHash,i.decision_id decisionId,i.cache_hit cacheHit,e.machine_status machineStatus,
      e.effective_status effectiveStatus,e.needs_reevaluation needsReevaluation
      FROM screening_job_items i LEFT JOIN effective_decisions e ON i.decision_id=e.id WHERE i.job_id=?
      ${status?'AND i.status=?':''} ORDER BY i.id LIMIT ? OFFSET ?`).all(req.params.job,...(status?[status]:[]),...page(req.query));
  });
  app.get(job+'/attempts',req=>db.prepare(`SELECT i.record_id recordId,a.id,a.ordinal,a.started,a.ended,a.outcome,
    c.status callStatus,c.reserved,c.input,c.output,c.reported_model reportedModel
    FROM screening_job_items i JOIN screening_attempts a ON i.id=a.item_id LEFT JOIN model_calls c ON c.attempt_id=a.id
    WHERE i.job_id=? ORDER BY a.rowid DESC LIMIT ? OFFSET ?`).all(req.params.job,...page(req.query)));
  for(const path of [base+'/audit',job+'/logs']) app.get(path,req=>{
    const {project,job}=req.params;
    return db.prepare(`SELECT id,job_id jobId,at,event,details FROM audit_logs WHERE project_id=?
      ${job?'AND job_id=?':''} ORDER BY id DESC LIMIT ? OFFSET ?`).all(project,...(job?[job]:[]),...page(req.query))
      .map(row=>({...row,details:JSON.parse(row.details)}));
  });
  app.get(reviewPath,({params:p})=>reviews(db,p.project,p.record,p.run));
  app.post(reviewPath,{schema:{body:batchSchemas.review}},({params:p,body})=>review(db,p.project,p.record,p.run,body));
}
