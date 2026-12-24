import {test} from 'node:test';
import assert from 'node:assert/strict';
import {priorityWitness,localLabels} from '../../apps/server/initial-priority.mjs';
import {screenDomains} from '../../apps/server/initial-protocol.mjs';
import {initialPanel} from '../../apps/server/initial-panel.mjs';
import {randomUUID} from 'node:crypto';
const clauses={P:'Pediatric HSCT',I:'Busulfan or 12 Gy TBI',C:'Dose or timing',O:'Chronic GVHD',D:'Exclude case report or review',N:'All studies: at least 10'};
const keys=Object.keys(clauses),ids=Object.fromEntries(keys.map((k,i)=>[k,[i]]));
const panel=initialPanel({groups:ids,required:keys,blocks:Object.values(clauses).map(text=>({text})),sourceVersion:randomUUID()});
const plan={minimumCount:10,minimum:12,clauses,ids,panel};
const paper=(abstract,title='Conditioning in transplantation')=>({id:randomUUID(),title,abstract});
const check=(key,r,c=[1,1])=>priorityWitness(r,plan,key,c);
const mixed='We evaluated 60 patients, median age 48 (18-61 years), undergoing hematopoietic transplantation.';
const kidney='Objective: We assessed renal injury. Acute kidney injury occurred in 25% of the patients.';
test('read complete recipient age ranges and adult disease qualifiers, distinguish a covariate from a subgroup',()=>{
 for(const s of [
  mixed+' Younger patient age (P = .02) was associated with survival.',
  mixed+' The percentage <5% was correlated with relapse.',
  'Methods: Forty adult myeloid leukemia patients received a transplant.',
  'Methods: We enrolled 35 adult AML patients treated with HSCT.',
  'We studied patients, aged 24 to 70 years, with related donors.'
 ])assert(check('P',paper(s)),s);
});
test('protect age subgroups, alternative ages, follow-up, donors, and ambiguous distributions',()=>{
 for(const s of [
  mixed+' Children were analyzed separately.',mixed+' Results by age group are reported.',
  'We studied patients aged 18-21 years.','Adults with leukemia aged 18 to 21 years underwent HSCT.',
  'We enrolled 24 patients with a median age of 53 years.',
  'The median age of patients was 49 years (IQR 28-66 years).',
  'The age of donors ranged from 30 to 60 years.','We recruited patients aged 30-65 years at follow-up.',
  'The recipients were aged 3-16 years. Adult donors were used.',
  'Adult survivors of childhood cancer were enrolled.','Adult patients were excluded.'
 ]){
  const r=paper(s);assert(!check('P',r),s);assert(!localLabels(r,plan),s);
 }
});
test('study question and quantified outcome must align, with all relevant alternatives protected',()=>{
 const title='Acute kidney injury after transplantation';
 assert(check('O',paper(kidney,title),[0,2]));
 const survival='We retrospectively evaluated clinical outcomes following HSCT. Overall survival was 64%. Relapse occurred in 18% of patients.';
 assert.equal(check('O',paper(survival),[2,2])?.basis,'study_context');
 assert(!check('O',paper('Overall survival was 80%.'),[1,1]));
 for(const s of [kidney,survival])for(const signal of ['Chronic GVHD','cGVHD','a cataract','liver toxicity','secondary malignancy','ovarian dysfunction','seizure','sinusoidal obstruction syndrome','short stature','late effects','other complications','neurological toxicity','secondary endpoints']){
  const r=paper(s+' We assessed '+signal+' in participants.',title);
  assert(!check('O',r,[1,2]),signal);
 }
});
test('regimen evidence cannot ignore a possible study arm or confuse fraction size with total dose',()=>{
 const dose='All patients received a conditioning regimen with TBI at a total dose of 8 Gy.';
 assert(check('I',paper(dose)));
 for(const extra of [' The second group received intravenous busulfan.',' Another group received TBI 12 Gy.',' Another group received Busulfex.'])
  assert(!check('I',paper(dose+extra)),extra);
 assert(!check('I',paper('All patients received TBI 2 Gy per fraction.')));
 const s='The same conditioning regimen with TBI 12 Gy was given to all subjects. We compared groups by donor type.';
 assert(check('C',paper(s),[1,2]));
 for(const extra of [' An exposure subgroup was studied.',' Dose variation was studied.',' Timing of conditioning was compared.',' Patients received TBI 12 or 14 Gy.'])
  assert(!check('C',paper(s+extra),[1,2]),extra);
});
test('a local count is never an arm size, event count or incomplete enrollment; threshold is project specific',()=>{
 const a=paper('We enrolled seven consecutive HSCT recipients.');
 assert(check('N',a));assert(!priorityWitness(a,{...plan,minimumCount:5},'N',[1,1]));
 for(const s of ['We enrolled eight patients per center.','We included six patients in each group.','We analyzed eight patients in one arm.',
 'We studied 16 subjects. Six patients developed ocular toxicity.','Five of 96 patients received a transplant.',
 'We enrolled 180 patients, 8 patients developed complications.','We treated 12 children. Eight patients received busulfan.']){
  const r=paper(s);
  assert(!localLabels(r,plan),s);assert(!check('N',r),s);
 }
});
test('domain decisions use two exact anchors, expose blocked proposals and preserve independent exclusions',async()=>{
 const blank={offTopic:0,wrongPopulation:0,otherRegimen:0,noComparison:0,wrongDesign:0,tooSmall:0,eligible:[]};
 async function run(second){
  let n=0;
  const r=paper(mixed+' Chronic GVHD occurred in 10% of patients.');
  const adapter={async request(ms,v){const value={...blank,...(++n===1?{wrongPopulation:2,offTopic:3}:second)};assert(v(value));return {value,events:[]};}};
  const s=await screenDomains({adapter,record:r,plan,strict:true});
  assert.equal(n,2);return s;
 }
 const x=await run({wrongPopulation:2,offTopic:3});
 assert.equal(x.decision.status,'EXCLUDE_SUGGESTED');assert.deepEqual(x.findings.map(f=>f.key),['P']);
 assert.equal(x.checks.find(c=>c.key==='O').status,'possible_target_endpoint');
 assert(x.decision.evidence.some(e=>e.span.quote===mixed));assert.deepEqual(x.decision.evidenceErrors,[]);
 const y=await run({offTopic:3});assert.equal(y.decision,null);
 assert.equal(y.checks.find(c=>c.key==='P').status,'not_confirmed');
});

test('disease terms, qualifiers and population roles do not replace endpoint evidence',()=>{
 const tumor=paper('We investigated time to engraftment in neuroblastoma. Neutrophil engraftment was significantly delayed (P=0.03).','Time to engraftment after transplant for neuroblastoma');
 assert(check('O',tumor,[0,2]));
 assert(!check('O',{...tumor,abstract:tumor.abstract+' Neurological injury occurred in 8%.'},[0,2]));
 const prior='The protocol was previously used in pediatric patients. Here, we used it in 23 adult patients who underwent HSCT.';
 assert(check('P',paper(prior),[2,2]));
 assert(!check('P',paper(prior+' The children were included again with separate results.'),[2,2]));
 assert(check('P',paper('Methods: 42 adult patients, median age 44 years (range 19-63 years), were treated with HSCT. Minor mismatches were permitted.')));
});
test('corroborate single case, total number and dose interval without using events or a central value',()=>{
 const r=paper('A boy with leukemia treated with allogeneic BMT is described. He remained well.','A child undergoing transplant');
 assert(check('D',r,[0,0]));
 assert(!check('D',{...r,abstract:r.abstract+' Additional patients were treated in a second cohort.'},[0,0]));
 const total=paper('Results: Six patients who received HSCT were enrolled. All six patients were followed for one year.');
 assert(check('N',total));
 assert(!check('N',paper('Results: Six patients who received HSCT were enrolled per center. All six patients were followed.')));
 const dose=paper('The preparative regimen was TBI 800 (700-900) cGy plus chemotherapy.','TBI for transplantation');
 assert(check('I',dose,[0,1]));
 for(const r of [dose.abstract.replace('900','1400'),dose.abstract+' The alternative group received oral busulfan.',dose.abstract+' A cranial boost was given.'])
  assert(!check('I',{...dose,abstract:r},[0,1]),r);
});
test('treatment recognition preserves eligible competing regimens and real dose comparators',()=>{
 const t='Treosulfan conditioning for transplantation';
 const s='Patients (n = 37) receiving treosulfan-fludarabine conditioning were followed for one year.';
 assert(check('I',paper(s,t),[0,1]));
 assert(!check('I',paper(s+' Patients in a second group received busulfan.',t),[0,1]));
 assert(!check('I',paper(s+' A historical arm used BuMel.',t),[0,1]));
 const dose='All patients received a preparative regimen consisting of busulfan 10 mg/kg and cyclophosphamide 150 mg/kg.';
 assert(check('C',paper(dose),[0,1]));
 for(const x of [' A lower dose was administered to some patients.',' Dosing schedules were compared.',' The timing of administration differed by group.',' Other patients received TBI.',' A dose reduction was tested.'])
  assert(!check('C',paper(dose+x),[0,1]),x);
});

test('48 synthetic eligible title/abstract controls resist concordant misleading exclusion pointers',async()=>{
 const flags=['wrongPopulation','otherRegimen','noComparison','offTopic','wrongDesign','tooSmall'];
 let count=0;
 for(const age of ['2 to 15','8-18','12-20','16-21'])for(const study of ['retrospective cohort','prospective cohort']){
  const evidence=[
   'Adults were studied in previous reports.',
   'The reference group received conditioning with melphalan and fludarabine.',
   'All patients in that arm received the same conditioning regimen.',
   'Renal injury occurred in 25% of the participants.',
   'Previous studies included a case report.',
   'Four patients developed a rash.'
  ];
  const r=paper([...evidence,
   'Our '+study+' included 80 children and adolescents aged '+age+' years undergoing allogeneic HSCT.',
   'We compared this reference regimen with intravenous busulfan in 40 children.',
   'Chronic GVHD occurred in 16% of children, with incidence reported separately by treatment group.'
  ].join(' '),'Comparative cohort of pediatric transplant recipients');
  assert(!localLabels(r,plan));
  for(const [j,flag] of flags.entries()){
   const value={...Object.fromEntries(flags.map(k=>[k,0])),[flag]:j+2,eligible:[]};
   let attempts=0;
   const adapter={async request(ms,validate){
     assert(validate(value));assert.equal(JSON.parse(ms[1].content).lines[j+1][1],evidence[j]);attempts++;
     return {value,events:[]};
   }};
   const s=await screenDomains({record:r,plan,adapter,strict:true});
   assert.equal(attempts,2);assert.equal(s.decision,null,flag);count++;
  }
 }
 assert.equal(count,48);
});

