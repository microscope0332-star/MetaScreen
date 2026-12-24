import {test} from 'node:test';
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {fixture} from '../phase_05/fixture.mjs';
import {screenOne} from '../../apps/server/hybrid.mjs';
import {domainPlan} from '../../apps/server/initial-protocol.mjs';
import {priorityPlan,localLabels,priorityWitness} from '../../apps/server/initial-priority.mjs';
import {initialRequest} from '../../packages/llm-adapter/initial.mjs';
import {profileOf} from '../../apps/server/batch-cache.mjs';
function protocol(){
 const z=fixture(['age','dose','bus','outcome','design','count','follow']);
 const ir=z.version.ir;
 const types=['population','intervention','comparator','outcome','design','sample','followup'];
 const quotes=['HSCT 0-21 years, exclude mixed ages without separate pediatric data','Busulfan or TBI 12 Gy','Compare conditioning doses','Chronic GVHD','Retrospective cohort or case-control','Case-control n≥10','PRIVATE_FULLTEXT'];
 ir.rules.forEach((r,i)=>{
  r.category=types[i];r.quote=quotes[i];r.description=r.quote;
  if(i===4){r.type='include';r.mode='semantic';r.op='semantic_match';r.value=quotes[i];ir.tree.children[i]={atom:r.id};}
  if(i===6)r.stage='fulltext';
 });
 return z;
}
const record={schemaVersion:1,id:randomUUID(),projectId:randomUUID(),authors:['PRIVATE'],keywords:['PRIVATE'],language:'eng',externalId:null,doi:null,pmid:null,
 title:'Transplant recipients',abstract:null};
const z=protocol(),p=priorityPlan(z.version,domainPlan(z.version));
const run=(abstract,opts={})=>screenOne({...z,record:{...record,abstract},initial:true,allStudyMinimum:true,exclusionOnly:false,...opts});
const blank={offTopic:0,wrongPopulation:0,otherRegimen:0,noComparison:0,wrongDesign:0,tooSmall:0,eligible:[]};
test('project minimum applies to every design and skips API; preserve the original version',async()=>{
 const before=JSON.stringify(z.version);
 for(const a of ['We retrospectively analyzed eight patients undergoing allogeneic HSCT.','Six consecutive patients underwent bone marrow transplantation.','回顾性分析8例患者的移植结果。']){
  const s=await run(a,{allowModel:true,adapter:{request(){throw Error('unexpected call');}}});
  assert.equal(s.decision.status,'EXCLUDE_SUGGESTED',a);assert.equal(s.machineTags[0].detail,'N');
  assert.equal(s.model.events.length,0);assert.equal(s.decision.evidence.at(-1).span.quote,a);
 }
 assert.equal(JSON.stringify(z.version),before);
 for(const a of ['We enrolled 10 patients.','We enrolled 24 patients. Eight patients developed GVHD.','Eight patients received busulfan and 12 patients received TBI.','Five patients were excluded.','We enrolled twenty-eight patients.','We treated 1,008 patients.','Among 50 recipients, eight patients received busulfan.','We retrospectively evaluated eight patients in each group.'])
  assert(!localLabels({...record,abstract:a},p),a);
});
test('mixed age is a different reason from adult-only; protect subgroups and non-index ages',async()=>{
 const a='Patients aged 18–68 years underwent HSCT (median age 53 years).';
 const s=await run(a);assert.equal(s.decision.status,'EXCLUDE_SUGGESTED');
 assert.match(s.machineTags[0].display,/混合年龄/);
 for(const abstract of [a+' Pediatric subgroup results are reported separately.','The median age of patients was 53 years.','The donors were aged 26-64 years.','The patients were aged 24-44 years at follow-up.','Adult patients aged 18-21 years were enrolled.','Adult donors and pediatric patients were studied.']){
  const r={...record,abstract};
  assert(!localLabels(r,p),abstract);assert(!priorityWitness(r,p,'P',[1,1]),abstract);
 }
});
test('one verified topic mismatch suffices; a relevant secondary endpoint rescues the study',async()=>{
 const title='Pharmacokinetics of conditioning';
 const a='We investigated drug clearance. Results showed increased clearance in 23% of patients.';
 async function check(abstract,second){
  let calls=0;
  const adapter={async request(messages,v){
   assert(!JSON.stringify(messages).includes('PRIVATE'));assert.match(messages[0].content,/First check easy exclusion/);
   const value=++calls===1?{...blank,offTopic:2}:second<0?{...blank,offTopic:-second}:{...blank,eligible:[1,1,1,3,1,1]};assert(v(value));return {value,events:[]};
  }};
  const s=await run(abstract,{record:{...record,title,abstract},allowModel:true,adapter});
  assert.equal(calls,2);return s;
 }
 const s=await check(a,-3);
 assert.equal(s.decision.status,'EXCLUDE_SUGGESTED');assert.equal(s.machineTags[0].detail,'O');
 assert.equal(s.decision.evidence.length,3);
 for(const other of [' Chronic GVHD occurred in 8%.',' Cataract was assessed.',' We also measured secondary outcomes.'])
  assert.equal((await check(a+other,-3)).decision.status,'REVIEW_REQUIRED');
 assert.equal((await check(a,3)).decision.status,'REVIEW_REQUIRED');
});
test('policy requires matching enabled criteria, exact six-field contract and distinct cache',async()=>{
 const {version}=protocol();version.ir.tags[0].status='disabled';
 assert(!priorityPlan(version,domainPlan(version)));
 await assert.rejects(run('Study.',{version}),/unsupported_priority_protocol/);
 const a=initialRequest(record,p.clauses,0);
 assert(a.validate(blank));assert(!a.validate({...blank,tooSmall:2}));assert(!a.validate({...blank,tooSmall:'1'}));assert(!a.validate({...blank,tooSmall:undefined}));
 assert.notDeepEqual(profileOf({},null,false,false,true,true),profileOf({},null,false,false,true,false));
});

test('cross-sentence corroboration needs a real cohort and a matching denominator',()=>{
 const a={...record,title:'Conditioning in 8 children with leukemia',abstract:'Methods: Retrospective analysis was performed on 8 children who underwent transplantation.'};
 assert(priorityWitness(a,p,'N',[1,1]));
 for(const abstract of ['Methods: We studied 120 children and only 8 children had seizures.','Methods: 8 children were treated in each group.','Methods: Retrospective analysis was performed on 8 children and 22 controls.']){
  assert(!priorityWitness({...a,abstract},p,'N',[1,1]),abstract);
 }
 const mixed={...record,abstract:'We enrolled 30 patients (12 children and 18 adults). Overall survival was 78%.'};
 assert(priorityWitness(mixed,p,'P',[1,1]));
 assert(!priorityWitness({...mixed,abstract:mixed.abstract+' The pediatric results were reported separately.'},p,'P',[1,1]));
});
test('do not turn sole mention of a therapy, alternative dose or an unrelated age into an exclusion',()=>{
 const recordWith=abstract=>({...record,abstract});
 for(const abstract of ['All patients received the same conditioning regimen with TBI 12 or 14 Gy.','Patients received intravenous busulfan.','All patients received conditioning with busulfan 10 mg/kg. Other patients received a different regimen.']){
  assert(!priorityWitness(recordWith(abstract),p,'C',[1,1]),abstract);
 }
 const a=initialRequest(record,p.clauses,0);
 for(const bad of [{...blank,offTopic:-1},{...blank,wrongPopulation:2},{...blank,eligible:[1,1,1]},{...blank,eligible:[1,1,1,1,1,1],tooSmall:1}])assert(!a.validate(bad));
 assert.equal(a.decode({...blank,tooSmall:1}).N,-1);
});

test('direct mode accepts the first valid exclusion without a second semantic vote',async()=>{
 let calls=0;
 const adapter={async request(messages,v){
  const value={...blank,offTopic:2,otherRegimen:1};
  assert(v(value));calls++;return {value,events:[]};
 }};
 const s=await run('We measured clearance.',{modelDirect:true,allowModel:true,adapter});
 assert.equal(calls,1);assert.equal(s.decision.status,'EXCLUDE_SUGGESTED');
 assert.equal(s.clinical.validation,'model_direct');assert.equal(s.machineTags.length,2);
 assert.equal(s.triage.action,'exclude');
 assert(s.decision.evidence.every(e=>e.match.method==='exact'));
 const local=await run('We enrolled eight patients.',{modelDirect:true,allowModel:true,adapter});
 assert.equal(local.model.skip,'local_label');assert.equal(calls,1);
});
