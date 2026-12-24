import {test} from 'node:test';
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {fixture} from '../phase_05/fixture.mjs';
import {screenOne} from '../../apps/server/hybrid.mjs';
import {domainPlan} from '../../apps/server/initial-protocol.mjs';
import {initialRequest} from '../../packages/llm-adapter/initial.mjs';
import {verifyDomain} from '../../apps/server/initial-witness.mjs';
import {harness} from '../phase_06/fixture.mjs';
const record={schemaVersion:1,id:randomUUID(),projectId:randomUUID(),authors:['PRIVATE'],keywords:['PRIVATE'],language:'eng',externalId:null,doi:null,pmid:null,
 title:'Experience with transplantation',abstract:'Methods: We enrolled 32 patients.'};
const blank={P:0,I:0,C:0,O:0,D:0};
function protocol(){
 const z=fixture(['age','dose','bus','outcome','design','follow']);
 const ir=z.version.ir;
 const types=['population','intervention','comparator','outcome','design','followup'];
 const quotes=['Age 0 to 21 HSCT','Busulfan or TBI 12 Gy','Compare conditioning doses','Chronic GVHD','Retrospective cohort or case-control','PRIVATE_FULLTEXT'];
 ir.rules.forEach((r,i)=>{
  r.category=types[i];r.quote=quotes[i];r.description=r.quote;
  if(i===4){r.type='include';r.mode='semantic';r.op='semantic_match';r.value=quotes[i];ir.tree.children[i]={atom:r.id};}
  if(i===5)r.stage='fulltext';
 });
 return z;
}
test('full-text AND is deferred, not an automatic review. Full-text OR can still rescue a record',async()=>{
 const z=fixture(['count','dose']);z.version.ir.rules[1].stage='fulltext';
 const x=await screenOne({...z,initial:true,record});
 assert.equal(x.decision.status,'KEEP');assert.equal(x.triage.action,'fulltext');
 assert.deepEqual(x.triage.pending,['dose']);assert(!x.decision.reviewReasons.includes('dose:fulltext_required'));
 assert.equal((await screenOne({...z,record,exclusionOnly:false})).decision.status,'REVIEW_REQUIRED');
 z.version.ir.tree.op='OR';
 const a=await screenOne({...z,initial:true,record:{...record,abstract:'We enrolled 5 patients.'}});
 assert.equal(a.decision.status,'REVIEW_REQUIRED');
});
test('single record contract checks exact keys, number bounds, identity via request hash and stage privacy',()=>{
 const r=initialRequest(record,{P:'group'},0);
 assert(r.validate({...blank,O:-2}));assert(!JSON.stringify(r.messages).includes('PRIVATE'));
 for(const x of [{...blank,score:1},{...blank,C:'1'},{...blank,P:-3},{...blank,D:0.5},null,[],{}])assert(!r.validate(x));
 assert.notEqual(r.validate.requestHash,initialRequest(record,{P:'group'},1).validate.requestHash);
});
test('blind cross-check plus literal evidence for disqualifying population; never count model votes alone',async()=>{
 const z=protocol();assert(domainPlan(z.version));
 async function run(abstract,second,first={P:-2}){
  const sent=[];
  const adapter={async request(ms,v){sent.push(ms);const value={...blank,...(sent.length===1?first:second)};assert(v(value));return {value,events:[]};}};
  const s=await screenOne({...z,record:{...record,abstract},initial:true,adapter,allowModel:true});
  assert(!JSON.stringify(sent).includes('PRIVATE'));assert.equal(sent.length,2);
  assert.deepEqual(sent[0][1],sent[1][1]);
  return s;
 }
 const good='We enrolled 100 patients aged 31-59 years.';
 const s=await run(good,{P:-2});
 assert.equal(s.decision.status,'EXCLUDE_SUGGESTED');assert.equal(s.machineTags[0].detail,'P');
 assert.equal(s.decision.evidence.at(-1).span.quote,good);
 for(const a of ['We enrolled adults.','The median age was 42 years.','We enrolled 50 patients aged 16-67 years.',good+' A pediatric subgroup also participated.','Patients aged 30-50 years came for assessment at follow-up.']){
  const x=await run(a,{P:-2});assert.equal(x.decision.status,'REVIEW_REQUIRED',a);
 }
 assert.equal((await run(good,{P:2})).triage.action,'review');
 const mixed=await run('Patients were adults.',{P:-2,D:-2},{P:-2,D:2});
 assert.equal(mixed.clinical.validation,'unverified_contrast');
 assert.equal(mixed.triage.disagreement,true);assert.equal(mixed.triage.action,'review');
 const changed=protocol();changed.version.ir.tags[1].status='disabled';assert(!domainPlan(changed.version));
});
test('protect alternate therapy, retrospective cohorts, actual comparisons and listed complications',()=>{
 const p=domainPlan(protocol().version);
 const examples=[
 ['I','Patients received treosulfan in combination with fludarabine. Other patients received oral busulfan.'],
 ['C','We performed a single-arm study. We compared patients with different doses.'],
 ['D','We conducted a retrospective cohort study with eight patients.'],
 ['P','We enrolled 32 adult patients.'],
 ['D','This was not a case report.'],
 ['I','Conditioning regimen consisted of 4 Gy TBI. Another group received 12 Gy TBI.'],
 ['O','We investigated renal dysfunction. Renal dysfunction increased by 32%. Chronic GVHD was measured.']
 ];
 for(const [key,abstract] of examples)assert(!verifyDomain({...record,title:'Renal dysfunction',abstract},p,key,[1,1]),abstract);
});
test('distinguish background therapy from the administered regimen, and retain alternate arms',()=>{
 const p=domainPlan(protocol().version);
 const actual='All patients received conditioning with treosulfan and fludarabine followed by transplantation.';
 const abstract='Background: Busulfan may cause complications. '+actual;
 assert(verifyDomain({...record,abstract},p,'I',[2,2]));
 assert(!verifyDomain({...record,abstract},p,'I',[1,1]));
 assert(!verifyDomain({...record,abstract:abstract+' Another group received intravenous busulfan.'},p,'I',[2,2]));
 assert(!verifyDomain({...record,abstract:'Conditioning regimen consisted of TBI 2 Gy twice daily.'},p,'I',[1,1]));
});
test('batch supports the staged workflow and retains failed extraction in the review count',async t=>{
 const h=await harness(1);t.after(h.close);
 const url=await h.create({initial:true,exclusionOnly:false,allowModel:false});
 await h.post(url+'/start');const state=await h.wait(url);
 assert.equal((await h.get(h.base+'/records?state=initial_review&queue=1')).total,1);
 assert.equal((await h.get(h.base+'/records?state=await_fulltext&queue=1')).total,0);
 assert.equal(state.initialReview+state.deferredReview,state.review);assert.equal(state.config.initial,true);
});
