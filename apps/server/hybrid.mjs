import {domainPlan,screenDomains} from './initial-protocol.mjs';
import {priorityPlan,localLabels} from './initial-priority.mjs';
import {initialVersion,priorityVersion} from '../../packages/llm-adapter/initial.mjs';
import {locateCitation,compileCriteria,evaluateRecord,ScreeningValidationError} from '@metascreen/moonbit-core';
import {validate} from '@metascreen/shared-schema';
import {originalSpans} from '@metascreen/literature-parser';
import {extractMedicalFacts,promptVersion} from '@metascreen/llm-adapter';
import {enrollmentProof} from './enrollment-proof.mjs';
import {independentExclusion} from '../../packages/shared-schema/exclusions.mjs';
import {exclusionTags,designCode} from '../../packages/shared-schema/screening-tags.mjs';
import {roleEnabled,triageScope} from '../../packages/shared-schema/trial-eligibility.mjs';
import {roleRequest,roleVersion} from '../../packages/llm-adapter/study-roles.mjs';
import {screeningClauses,abstractVersion} from '../../packages/llm-adapter/abstract-screen.mjs';
import {screenExclusion} from './abstract-screen.mjs';
import {trialEvidence} from './trial-proof.mjs';
import {declaredDesign} from './declared-design.mjs';
import {directProof} from './direct-proof.mjs';
import {comparisonProof} from './comparison-proof.mjs';
import {designProof} from './design-proof.mjs';
import {observations,sameScope} from './observations.mjs';

const states={REPORTED:'reported',EXPLICITLY_NEGATED:'negated',NOT_REPORTED:'unreported',
  CONFLICTING:'conflict',UNCERTAIN:'unparseable'};
const controlled={
  species:['human','animal'],diagnosis:['AML','ALL','asthma','diabetes'],
  design:['systematic review','narrative review','retrospective cohort study','prospective cohort study','randomized controlled trial']
};
function compatible(rule,domain) {
  return rule.op==='exists' || [rule.value].flat().every(v=>domain.includes(v));
}
function span(input,criterionId,field,quote,start) {
  const id='ref_'+input.evidence.length;
  input.evidence.push({id,recordId:input.record.id,criterionId,field,quote,start,end:start+quote.length});
  return id;
}
function locate(input,criterionId,{source_field:field,quote,occurrence}) {
  const text=input.record.sources[field]??'';
  const start=locateCitation(text,quote,occurrence);
  if (start<0) return null;
  return span(input,criterionId,field,quote,start);
}

// Metadata is opt-in. A file's source label, keyword, generic RIS type or an
// unmatched vocabulary can never certify membership in a closed category.
function metadata(input,rules,scopes,trusted) {
  const domains={publicationType:['Review','Systematic Review','Meta-Analysis','Case Reports','Randomized Controlled Trial'],
    language:['eng','fra','deu','spa','zho','jpn','ita','por','rus']};
  for (const r of rules) {
    if (!['language','publication','design'].includes(r.field)) continue;
    const field=r.field==='language'?'language':'publicationType';
    const scope=scopes[r.id],value=input.record.sources[field];
    if (!trusted.includes(field) || !domains[field].includes(value) || !compatible(r,domains[field]) ||
        !sameScope(scope,{measure:'category',subject:field,population:'study',arm:'all'})) continue;
    const id=span(input,r.id,field,value,0);
    input.facts.push({criterionId:r.id,field:r.field,scope,value,unit:'',role:'study',origin:'metadata',
      status:'reported',evidenceIds:[id]});
  }
}

function attach(input,record,rules,scopes,medicalFacts,reviews) {
  const parsed=observations(record);
  const missing=new Set(medicalFacts.filter(f=>f.assertion_status==='NOT_REPORTED').map(f=>f.criterion_id));
  const checks=[];
  for (const f of medicalFacts) {
    const {criterion_id:criterionId,field,measure,subject,population_scope:population,group_scope:arm,
      extracted_value:value,unit}=f;
    const scope={measure,subject,population,arm};
    const rule=rules.find(r=>r.id===criterionId);
    const status=states[f.assertion_status];
    const evidenceIds=f.evidence.map(e=>locate(input,criterionId,e));
    const links=evidenceIds.filter(Boolean);
    const check={factId:f.fact_id,criterionId,evidenceIds:links,validation:'unverified'};
    checks.push(check);
    const fact={criterionId,field,scope,status,value,unit,origin:'candidate',role:'study',evidenceIds:links};
    input.facts.push(fact);
    const flag=reason=>{check.validation=reason;reviews.add(reason);};
    if (links.length!==evidenceIds.length) {flag('quote_not_found');continue;}
    if (status==='unreported') {check.validation='not_reported';continue;}
    if (missing.has(criterionId)) {flag('conflicting_facts');continue;}
    if (status==='conflict' || status==='unparseable' || f.uncertainty_reason.trim()) {
      flag(status==='conflict'?'conflicting_facts':'ambiguous_or_fulltext');continue;
    }
    if (!Object.hasOwn(scopes,criterionId) || !sameScope(scope,scopes[criterionId])) {
      flag('scope_unresolved');continue;
    }
    if (rule.mode==='semantic' || rule.op==='semantic_match') {flag('semantic_unverified');continue;}
    const matches=parsed.filter(o=>o.field===field && sameScope(o.scope,scope));
    const quotes=input.evidence.filter(s=>links.includes(s.id));
    const proof=matches.find(o=>quotes.every(q=>q.field==='abstract' && q.start<=o.start &&
      q.end>=o.end && q.start>=o.contextStart-30 && q.end<=o.contextStart+o.context.length+1));
    if (!proof) {
      const trusted=input.facts.find(x=>x!==fact && x.criterionId===criterionId && x.origin==='metadata');
      if (trusted && (trusted.value!==value || status!=='reported')) flag('metadata_conflict');
      else if (trusted && quotes.every(q=>q.field===subject && q.quote===trusted.value)) check.validation='metadata_duplicate';
      else flag('context_unverified');
      continue;
    }
    // Do not let the provider silently select just one of several incompatible statements.
    if (matches.some(o=>o.negated!==proof.negated || o.literal!==proof.literal)) {
      flag('conflicting_facts');continue;
    }
    if (proof.negated!==(status==='negated') || (proof.value!==undefined && (value!==proof.value || unit!=='')) ||
        (measure==='category' && !compatible(rule,controlled[subject]))) {
      flag('value_or_polarity_unverified');continue;
    }
    if (proof.value===undefined) links.push(span(input,criterionId,'abstract',proof.literal,proof.start));
    // Origin on the engine wire is a local attestation to this specific
    // grammar match. The original model proposal and its provenance survive.
    fact.origin='verified';
    check.validation='bounded_context';
    check.context={quote:proof.context,start:proof.contextStart,end:proof.contextStart+proof.context.length};
  }
  return checks;
}

// The same bounded sentence grammar used to check model extractions can
// supply complete study facts without a call. Never fill in a missing fact.
function titleFacts(study,rules,scopes,known){
 const text=[study.title,study.abstract].join('\n');
 if(!study.abstract?.trim()||text.length>12500||/ignore|prompt|instructions?|hypothetical|previous (?:study|trial)|protocol|other trials?|prior (?:study|trial)|post.hoc|subgroup|secondary analysis|background:|忽略|指令|既往|亚组/i.test(text))return [];
 const seen=observations(study),out=[];
 for(const r of rules){
   const s=scopes[r.id];
   if(!s||r.mode!=='hybrid'||r.op==='semantic_match'||known.some(f=>f.id===r.id))continue;
   const hits=seen.filter(o=>o.field===r.field&&sameScope(s,o.scope));
   if(!hits.length)continue;
   const o=hits[0];
   if(hits.some(x=>x.literal!==o.literal||x.negated!==o.negated))continue;
   if(s.measure==='category'&&(!controlled[s.subject]||!compatible(r,controlled[s.subject])))continue;
   if(r.field==='concept'&&(r.value!==o.value||!['contains_concept','not_contains_concept'].includes(r.op)))continue;
   let value=o.value,unit='';
   if(value===undefined){
     const m=/^(\d+(?:\.\d+)?)(?:\s*(?:[-–—]|至|to)\s*(\d+(?:\.\d+)?))?\s*([a-zA-Z年月个周天岁]*)$/.exec(o.literal);
     if(!m)continue;
     value=m[2]?[Number(m[1]),Number(m[2])]:Number(m[1]);unit=m[3];
   }
   out.push({id:r.id,field:r.field,value,unit,status:o.negated?'negated':'reported',
    proof:[['abstract',o.context,o.contextStart],['abstract',o.literal,o.start]]});
 }
 return out;
}

import {directPlan,directVersion} from './direct-initial.mjs';
export async function screenOne({version,scopes,record,adapter,exclusionOnly,initial=false,modelDirect=false,allStudyMinimum=false,allowModel=false,trustedFields=[],
  program=compileCriteria(version,scopes),strict=false,verified={facts:[],evidence:[]}}) {
  const start=performance.now();
  if (!validate('LiteratureRecord',record)) throw Error('invalid_record');
  const titleOnly=initial||typeof exclusionOnly==='boolean';
  if(modelDirect&&(!initial||exclusionOnly))throw Error('invalid_screening_input');
  const basePlan=initial?domainPlan(version):null;
  const plan=allStudyMinimum?priorityPlan(version,basePlan):basePlan??(modelDirect?directPlan(version):null);
  if(allStudyMinimum&&!plan)throw Error('unsupported_priority_protocol');
  const domainVersion=plan?.generic?directVersion:allStudyMinimum?priorityVersion:initialVersion;
  const decide=(data,flags)=>evaluateRecord(program,data,flags,initial);
  const study=titleOnly?{...record,keywords:[],meshTerms:[],publicationTypes:[],language:null,year:null}:record;
  const rules=version.ir.rules.filter(r=>r.required && r.stage==='abstract');
  const {title,abstract,language,publicationTypes=[]}=record;
  const sources={};
  const reviews=new Set();
  const publicationType=publicationTypes.length===1?publicationTypes[0]:null;
  for (const [name,text] of Object.entries(titleOnly?{title,abstract}:{title,abstract,language,publicationType})) {
    if (!text) continue;
    if (text.length>(['title','abstract'].includes(name)?1000000:300)) reviews.add('source_limit');
    else sources[name]=text;
  }
  const input={schemaVersion:1,stage:'abstract',record:{id:record.id,sources},...structuredClone({
    facts:verified.facts,evidence:verified.evidence
  })};

  const tags=new Map(version.ir.tags.map(t=>[t.reasonCode,t]));
  const eligible=rules.filter(r=>{
    const tag=tags.get(r.reasonCode);
    return !(tag?.status==='disabled'||tag?.initialLabels?.some(x=>!x.enabled&&x.key===independentExclusion(r)));
  });
  if(!titleOnly)metadata(input,eligible,scopes,trustedFields);
  const clauses=titleOnly?screeningClauses(eligible,scopes,version.ir.tags):[];
  const useExclusion=clauses.length>0;
  const active=eligible.filter(r=>roleEnabled(r,scopes[r.id]));
  const roleOnly=active.length===1&&eligible.length===1;
  const trialInitial=roleOnly&&scopes[active[0].id].subject===triageScope;
  const safeInput=title?.trim()&&title.length<=500&&(abstract??'').length<=12000&&
    !/ignore (?:all |the )?(?:previous |prior )?instructions|system prompt|忽略.{0,12}指令|EXCLUDE_SUGGESTED|REVIEW_REQUIRED|[\u200b-\u200f\u202a-\u202e\uFFFD]/i.test([title,abstract,...(titleOnly?[]:record.keywords)].join(' '));
  const clinical=plan||useExclusion||active.length||eligible.some(r=>scopes[r.id]?.subject==='index_condition'||r.type==='exclude'&&r.field==='design'&&r.mode==='hybrid'&&r.op==='in_set')?{version:plan?domainVersion:useExclusion?abstractVersion:roleVersion,proofs:[],candidate:null,validation:'unresolved'}:null;
  function attest({id,proof,value='molecular modelling',field='design',unit='',status='reported',design},source){
    const rule=rules.find(r=>r.id===id);
    const controls=tags.get(rule?.reasonCode)?.initialLabels;
    if(design&&controls?.some(t=>!t.enabled&&(t.key===designCode(design)||
       (t.key==='retrospective'&&designCode(design)==='observational'&&/retrospectiv|回顾性/i.test([title,abstract].join(' ')))))){
      if(clinical)clinical.validation='label_disabled';
      return;
    }
    const evidenceIds=proof.map(([field,text,start])=>span(input,id,field,text,start));
    input.facts.push({criterionId:id,field,scope:scopes[id],status,
      value,unit,role:'study',origin:'verified',evidenceIds});
    if(design&&clinical){clinical.proofs.push({criterionId:id,source,design,evidenceIds});clinical.validation='verified';}
  }
  if(initial&&/ignore (?:all |the )?(?:previous |prior )?instructions|system prompt|忽略.{0,12}指令|EXCLUDE_SUGGESTED/i.test([title,abstract].join(' ')))reviews.add('untrusted_instruction');
  if(!reviews.size && !verified.facts.length && !verified.evidence.length){
    const attestations=[...designProof(study,eligible,scopes),...comparisonProof(study,eligible,scopes),
      ...enrollmentProof(study,eligible,scopes),...directProof(study,eligible,scopes)];
    if(useExclusion)attestations.push(...declaredDesign(study,clauses,attestations));
    if(titleOnly)attestations.push(...titleFacts(study,eligible,scopes,attestations));
    for(const item of attestations)attest(item,'local');
    if(active.length){
      const proof=trialEvidence(study,active,scopes);
      clinical.validation=proof.issue??'verified';
      for(const item of proof.facts)attest(item,'local');
    }
  }
  const l1=decide(input,[...reviews]);
  let events=[],medicalFacts=[],checks=[],skip=null;
  let route=null;
  const hard=l1.status==='EXCLUDE_SUGGESTED';
  const label=allStudyMinimum&&safeInput&&!reviews.size&&!hard&&!l1.evidenceErrors.length&&
    !l1.reviewReasons.some(x=>/conflicting_facts|unparseable_fact/.test(x))&&localLabels(study,plan,modelDirect);
  if(allStudyMinimum)clinical.scopeConfirmation=plan.confirmation;
  if(label){
    skip='local_label';
    route={findings:[label],decision:plan.panel.decide(study,[label]),responses:[]};
    Object.assign(clinical,{validation:'verified',domainFindings:route.findings,domainResponses:[],unverifiedDomains:[]});
  }
  else if (hard) skip='hard_exclusion';
  else if (initial&&(l1.evidenceErrors.length||reviews.size||l1.reviewReasons.some(x=>/conflicting_facts|unparseable_fact/.test(x))))skip='invalid_source';
  else if (!abstract?.trim()&&!((trialInitial||useExclusion||plan)&&allowModel&&safeInput)) {skip='missing_abstract';reviews.add(skip);}
  else if (!allStudyMinimum&&l1.status==='KEEP') skip='resolved';
  else if (l1.evidenceErrors.length || reviews.size) skip='invalid_source';
  else if(!eligible.length&&rules.length){skip='label_disabled';reviews.add(skip);}
  else if (!rules.length || !allStudyMinimum&&l1.truth==='TRUE') skip='fulltext_required';
  else if (!allowModel) {skip='model_not_authorized';reviews.add(skip);}
  else if (!adapter) {skip='model_unavailable';reviews.add(skip);}
  else if(modelDirect&&!plan){skip='unsupported_direct';reviews.add(skip);}
  else if(plan){
    route=await screenDomains({record:study,plan,adapter,strict,modelDirect});
    events=route.events;
    Object.assign(clinical,{validation:route.validation,domainResponses:route.responses,
      domainFindings:route.findings,unverifiedDomains:route.rejected,...(allStudyMinimum||modelDirect?{domainChecks:route.checks}:{})});
    if(!route.decision)reviews.add(route.validation);
  }
  else if(useExclusion){
    route=await screenExclusion({adapter,record,items:clauses,strict});
    events=route.events;
    clinical.validation=route.validation;
    clinical.responses=route.responses;
    if(route.fact)attest(route.fact,'abstract_verified');
    else reviews.add(route.validation);
  }
  else if(roleOnly){
    if(clinical.validation==='source_limit'||(trialInitial?!safeInput:['ambiguous_context','incomplete_source'].includes(clinical.validation))){
      reviews.add('untrusted_or_incomplete_source');skip='invalid_source';
    }else{
      const {messages,validate:check}=roleRequest(record,active[0],version.ir.tags);
      const result=await adapter.request(messages,check)
        .catch(error=>{if(strict)throw error;return {events:[],error:'adapter_failure'};});
      events=result.events;
      const failure=result.error??(!check(result.value)?'schema':null);
      if(failure){
        if(strict)throw Error(failure);
        reviews.add('model_'+failure);
      }else{
        clinical.candidate=result.value;
        const proof=clinical.validation==='label_disabled'?{issue:'label_disabled',facts:[]}:trialEvidence(study,active,scopes,result.value);
        const conflict=proof.facts.some(f=>(f.design==='randomized'?'none':designCode(f.design))!==result.value.reason);
        clinical.validation=conflict?'reason_conflict':proof.issue??'verified';
        if(conflict||proof.issue)reviews.add(clinical.validation);
        else for(const item of proof.facts)attest(item,'role_verified');
      }
    }
  }
  else {
    const source=titleOnly?{id:record.id,title,abstract,keywords:[],meshTerms:[],publicationTypes:[]}:record;
    const result=await extractMedicalFacts(adapter,source,eligible,scopes,version.ir.tags)
      .catch(error=>{if(strict)throw error;return {events:[],error:'adapter_failure'};});
    if (strict && result.error&&!(titleOnly&&['schema','incomplete','invalid_json'].includes(result.error))) throw Error(result.error);
    events=result.events;
    if (result.error) reviews.add('model_'+result.error);
    else {
      medicalFacts=result.value.facts;
      checks=attach(input,source,rules,scopes,medicalFacts,reviews);
    }
    if (/ignore (?:all |the )?(?:previous |prior )?instructions|system prompt|忽略.{0,12}指令|EXCLUDE_SUGGESTED/i.test(
      [title,abstract,...source.keywords,...source.meshTerms??[]].join('\n'))) reviews.add('untrusted_instruction');
  }
  if(exclusionOnly&&l1.status==='KEEP')reviews.add('exclusion_only');
  let decision;
  try {decision=decide(input,[...reviews]);}
  catch (e) {
    if (!(e instanceof ScreeningValidationError) || (!medicalFacts.length&&!clinical?.candidate)) throw e;
    decision=decide({...input,facts:l1.facts,evidence:l1.evidence.map(x=>x.span)},['model_payload_invalid']);
    for (const check of checks) check.validation='payload_invalid';
  }
  if(allStudyMinimum&&decision.status==='KEEP')decision=decide(input,['all_study_minimum_unverified']);
  if(titleOnly&&decision.status==='KEEP'&&!rules.some(r=>r.type==='include'))decision=decide(input,[...reviews,'no_inclusion_gate']);
  if(exclusionOnly&&decision.status==='KEEP')decision=decide(input,[...reviews,'exclusion_only']);
  let tagsOut=exclusionTags(decision,version.ir,clinical);
  if(plan&&route?.decision&&(!exclusionOnly||route.decision.status!=='KEEP')&&!decision.evidenceErrors.length&&
     !decision.reviewReasons.some(x=>/conflicting_facts|unparseable_fact/.test(x))){
    const conflict=route.validation!=='model_direct'&&route.findings.some(f=>!f.support&&l1.evaluations.some(e=>plan.ids[f.key].includes(e.criterionId)&&
      e.truth==='TRUE'&&rules.find(r=>r.id===e.criterionId)?.type==='include'));
    if(conflict){clinical.validation='conflicting_facts';decision=decide(input,['conflicting_facts']);}
    else{
      decision=route.decision;
      clinical.domainVersion=plan.panel.version;
      clinical.sourceRules=plan.ids;
      tagsOut=route.findings.filter(f=>!f.support).map(f=>{
        const rule=plan.panel.version.ir.rules.find(r=>r.id===f.key);
        const e=decision.evaluations.find(x=>x.criterionId===f.key);
        return {criterionId:f.key,reasonCode:rule.reasonCode,label:f.reason,explanation:f.reason,
         detail:f.key,display:f.reason,quote:rule.quote,evidenceIds:e.evidenceIds,sourceCriteria:plan.ids[f.key]};
      });
    }
  }
  // A failed witness for one domain must not mask opposite verdicts in another.
  const [firstRead,secondRead]=route?.responses??[];
  const disagreement=Boolean(secondRead&&Object.keys(firstRead).some(k=>firstRead[k]*secondRead[k]<0));
  const triage=initial?{
    disagreement,
    action:decision.status==='EXCLUDE_SUGGESTED'?'exclude':decision.status==='KEEP'?'fulltext':
      (['insufficient_evidence','unverified_contrast','no_explicit_exclusion','possible_eligibility'].includes(clinical?.validation)||
        skip==='fulltext_required'||skip==='missing_abstract')&&!disagreement&&!decision.evidenceErrors.length&&
       !decision.reviewReasons.some(x=>/conflicting_facts|unparseable_fact|untrusted/.test(x))?'fulltext':'review',
    pending:version.ir.rules.filter(r=>r.required&&r.stage==='fulltext').map(r=>r.id),
    crossRecord:version.ir.rules.filter(r=>r.stage==='cross_record').map(r=>r.id)
  }:null;
  const positions=record.abstractMap?decision.evidence.filter(e=>e.match && e.span.field==='abstract')
    .map(({span:s})=>({id:s.id,original:originalSpans(record,s.start,s.end)})):[];
  const usage=events.reduce((sum,e)=>{
    if (e.usage) for (const key of ['input','output','total']) sum[key]+=e.usage[key];
    else sum.unknownAttempts++;
    return sum;
  },{input:0,output:0,total:0,unknownAttempts:0});
  return {screeningVersion:'0.5.0',...(modelDirect?{modelDirect}:{}),...(titleOnly?{exclusionOnly}:{}),record,version,scopes,trustedFields,l1,medicalFacts,checks,positions,decision,
    machineTags:tagsOut,...(triage?{triage}:{}),...(clinical?{clinical}:{}),model:{name:adapter?.model??null,provider:adapter?.provider??null,authorized:allowModel,
      promptVersion:plan?domainVersion:useExclusion?abstractVersion:roleOnly?roleVersion:promptVersion,skip,savedCalls:hard||label?1:0,events,usage},durationMs:Math.round(performance.now()-start)};
}
