import {createHash} from 'node:crypto';
import {medicalFactsSchema} from '@metascreen/shared-schema';
import {abstractVersion} from '../../packages/llm-adapter/abstract-screen.mjs';
import {initialVersion,priorityVersion} from '../../packages/llm-adapter/initial.mjs';
import {roleVersion} from '../../packages/llm-adapter/study-roles.mjs';
import {promptVersion} from '@metascreen/llm-adapter';
import {audit} from '../../packages/database/hybrid.mjs';

export const sha=value=>createHash('sha256').update(value).digest('hex');
export const hash=value=>sha(JSON.stringify(value,(_,v)=>v && typeof v==='object' && !Array.isArray(v)
  ?Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])):v));

import {directVersion} from './direct-initial.mjs';
export function profileOf(program,adapter,allowModel,exclusionOnly,initial,allStudyMinimum=false,modelDirect=false) {
  return {provider:allowModel?adapter?.provider??null:null,endpoint:allowModel?adapter?.endpointHash??null:null,
    model:allowModel?adapter?.model??null:null,parameters:allowModel?adapter?.parameters??null:null,
    ...(modelDirect?{modelDirect,directVersion}:{}),...(initial?{initial:true,initialVersion}:{}),...(allStudyMinimum?{allStudyMinimum,priorityVersion}:{}),promptVersion,roleVersion,...(typeof exclusionOnly==='boolean'?{abstractVersion,exclusionOnly,triageVersion:2}:{}),schema:hash(medicalFactsSchema),extractor:'medical-0.12.0',engine:program.engineVersion,
    criteriaDigest:program.criteriaDigest,criteriaVersionId:program.criteriaVersionId,allowModel};
}
export function cacheKeys(ctx,item) {
  const {profile,config,version}=ctx;
  const {engine,criteriaDigest,criteriaVersionId,...extraction}=profile;
  const common={project:item.project_id,record:item.record_id,content:item.content_hash,extraction,scopes:config.scopes};
  // Reuse measured quantities under changed cutoffs only with the same wording, units and scope.
  // The model sees enabled reason labels, so those must also bind the extraction cache.
  const rules=version.ir.rules.filter(r=>r.required && r.stage==='abstract').map(rule=>{
    const {op,value,...rest}=rule;
    return rule.mode!=='semantic' && ['age','dose','count','duration','proportion'].includes(rule.field) &&
      ['greater_than','greater_or_equal','less_than','less_or_equal','between'].includes(op)
      ?{...rest,kind:'measurement'}:rule;
  });
  const codes=new Set(rules.map(r=>r.reasonCode));
  const labels=(version.ir.tags??[]).filter(t=>t.status==='enabled'&&codes.has(t.reasonCode)).map(t=>[t.reasonCode,t.labelZh,t.initialLabels]);
  return {facts:hash({...common,rules,labels,disabled:(version.ir.tags??[]).filter(t=>t.status==='disabled'&&codes.has(t.reasonCode)).map(t=>t.reasonCode)}),decision:hash({...common,engine,criteriaDigest,criteriaVersionId,
    trusted:config.trustedFields})};
}
export function lookup(db,item,kind,key) {
  const row=db.prepare(`SELECT c.checksum,c.source,d.snapshot FROM screening_cache c JOIN screening_decisions d ON d.id=c.source
    JOIN screening_jobs j ON j.id=d.job_id WHERE c.project_id=? AND c.kind=? AND c.key=?
    AND d.record_id=? AND j.project_id=c.project_id`).get(item.project_id,kind,key,item.record_id);
  if (!row) return null;
  const data=JSON.parse(row.snapshot);
  if (sha(row.snapshot)!==row.checksum || data.provenance?.keys?.[kind]!==key ||
    data.provenance.contentHash!==item.content_hash || data.record.id!==item.record_id || data.record.projectId!==item.project_id) {
    audit(db,item.project_id,item.job_id,'cache_rejected',{item:item.id,kind});
    return null;
  }
  return {source:row.source,data};
}
export function remember(db,item,id,snapshot) {
  const {decision,checks,medicalFacts,provenance}=snapshot;
  // A new extraction can contradict the last valid answer. Retire cache pointers,
  // never the source decisions, when the newer answer cannot replace them.
  const discard=kind=>db.prepare('DELETE FROM screening_cache WHERE project_id=? AND kind=? AND key=?')
    .run(item.project_id,kind,provenance.keys[kind]);
  const verified=checks.every(c=>c.validation==='bounded_context') && !decision.evidenceErrors.length;
  if (medicalFacts.length && !verified) discard('facts');
  if (decision.reviewReasons.some(x=>/^model_(?:schema|incomplete|invalid_json)$/.test(x)) || decision.evidenceErrors.length || checks.some(c=>!['bounded_context','metadata_duplicate','not_reported'].includes(c.validation))) {
    discard('decision');
    return;
  }
  const checksum=sha(db.prepare('SELECT snapshot FROM screening_decisions WHERE id=?').get(id).snapshot);
  const insert=db.prepare(`INSERT INTO screening_cache VALUES(?,?,?,?,?) ON CONFLICT(project_id,kind,key)
    DO UPDATE SET source=excluded.source,checksum=excluded.checksum`);
  insert.run(item.project_id,'decision',provenance.keys.decision,id,checksum);
  if (medicalFacts.length && verified)
    insert.run(item.project_id,'facts',provenance.keys.facts,id,checksum);
}
