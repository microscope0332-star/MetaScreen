import {createHash} from 'node:crypto';
import {fixture} from '../phase_05/fixture.mjs';
import {screenOne} from '../../apps/server/hybrid.mjs';
import {domainPlan} from '../../apps/server/initial-protocol.mjs';
import {priorityPlan,priorityWitness,localLabels} from '../../apps/server/initial-priority.mjs';
import {parseSource,draft,reviewDraft} from '@metascreen/document-parser';
import {roleScope} from '../../packages/shared-schema/trial-eligibility.mjs';
import {observations} from '../../apps/server/observations.mjs';

const id='11111111-1111-4111-8111-111111111111';
async function trial() {
  const source=await parseSource('trial.txt',Buffer.from('We included randomized controlled trials of intensive exercise in older adults.'));
  const before=draft(source), next=structuredClone(before);
  for(const q of next.questions)q.answer='Confirmed for synthetic test';
  const ir=reviewDraft(next,before,source,true);
  return {version:{id,status:'locked',version:1,ir},scopes:{[ir.rules[0].id]:{measure:'concept',subject:roleScope,arm:'all',population:'study'}}};
}

function transplant() {
  const z=fixture(['age','dose','bus','outcome','design','count','follow']);
  const categories=['population','intervention','comparator','outcome','design','sample','followup'];
  const quotes=['HSCT 0-21 years, exclude mixed ages without separate pediatric data','Busulfan or TBI 12 Gy','Compare conditioning doses','Chronic GVHD','Retrospective cohort or case-control','Case-control n≥10','Full text follow-up'];
  z.version.id=id;
  const ir=z.version.ir;
  ir.rules.forEach((r,i)=>{
    r.category=categories[i];r.quote=r.description=quotes[i];
    if(i===4){Object.assign(r,{type:'include',mode:'semantic',op:'semantic_match',value:r.quote});ir.tree.children[i]={atom:r.id};}
    if(i===6)r.stage='fulltext';
  });
  return {...z,initial:true,allStudyMinimum:true,exclusionOnly:false};
}

const titles=['Conditioning after transplantation','Meta-analysis of clinical trials',
  'Sleep in adults: a retrospective cohort study','皮肤反应与造血干细胞移植','Single case report',
  'Molecular docking in mice','Exercise in older adults: randomized controlled trial','Kidney transplantation and survival'];
const abstracts=[null,'Methods: We enrolled 8 patients. The total TBI dose was 1200 cGy.',
  'Methods: We reviewed medical records of 350 patients. Results: 120 patients had painful symptoms.',
  'We retrospectively analyzed eight patients undergoing allogeneic HSCT.',
  'We evaluated 60 patients, median age 48 (18-61 years), undergoing hematopoietic transplantation.',
  'Methods: We searched PubMed and Embase. Results: Seven trials were included.',
  'Methods: We enrolled 19 participants. The age range was 0-21 years. Patients received busulfan.',
  'We enrolled 10 patients. The mean age was 54 years. The minimum follow-up was 6 months.',
  '回顾性分析8例患者的移植结果。','方法：本研究患者年龄为3至17岁。结果：其中5例发生感染。',
  'Methods: We enrolled 11 participants. Results: The intervention group included 8 participants.',
  'Background: We enrolled 8 participants. Results: The authors reported improved sleep.',
  'A previous study enrolled six patients. Our cohort included 120 recipients.',
  'The donors were aged 24-54 years. Children underwent allogeneic transplantation.',
  'We report one patient with graft failure. No patients received busulfan.',
  'Objective: We assessed renal injury. Acute kidney injury occurred in 25% of the patients.',
  'Conditioning regimen consisted of TBI 2 Gy twice daily.',
  'Methods: We enrolled 10 participants. The total TBI dose was 12 Gy. The age range was 1-18 years.',
  'Study protocol: Patients will be enrolled in the trial.','🧬 We enrolled 9 participants. The age range was 18-21 years.'];

export async function comparison() {
  const transplantRules=transplant();
  const plan=priorityPlan(transplantRules.version,domainPlan(transplantRules.version));
  const profiles={direct:{...fixture(['disease','design']),initial:true,modelDirect:true},numeric:fixture(['count','dose','age']),design:await trial(),transplant:transplantRules};
  const results=[];
  for (const [profile,settings] of Object.entries(profiles)) {
    settings.version.id=id;
    for (const [i,title] of titles.entries()) for (const [j,abstract] of abstracts.entries()) {
      const record={schemaVersion:1,id,projectId:id,authors:[],keywords:[],meshTerms:[],publicationTypes:[],externalId:null,doi:null,pmid:null,title,abstract};
      const value=[{G1:1,G2:1},{G1:-1,G2:0},{G1:0,G2:1},{G1:0,G2:0}][j%4];
      const adapter={request:async()=>({value,events:[]})};
      const s=await screenOne({...settings,record,allowModel:profile==='direct',adapter});
      const row={decision:s.decision,tags:s.machineTags,triage:s.triage,observations:observations(record)};
      if(profile==='transplant'){
        row.labels=localLabels(record,plan,true);
        row.witnesses=Object.fromEntries(['P','I','C','O','D','N'].map(k=>[k,[false,true].map(positive=>{
          const check={};
          const cited=abstract?[1,1]:[0,0];
          return {hit:priorityWitness(record,plan,k,cited,positive,check),check};
        })]));
      }
      results.push({key:profile+'-'+i+'-'+j,status:s.decision.status,hash:createHash('sha256').update(JSON.stringify(row)).digest('hex')});
    }
  }
  return results;
}
