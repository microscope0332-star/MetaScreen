import {screenOne} from '../apps/server/hybrid.mjs';
import {parseSource,draft,reviewDraft} from '@metascreen/document-parser';
import {triageScope} from '../packages/shared-schema/trial-eligibility.mjs';

import {createDesignGate,screenDesign} from '../packages/moonbit-core/screening.generated.mjs';
import {readFileSync} from 'node:fs';

const records=JSON.parse(readFileSync(0,'utf8'));
const gate=createDesignGate(false,false);
const runs={workbench:[],exercise:[]};
const id='11111111-1111-4111-8111-111111111111';
const source=await parseSource('trial.txt',Buffer.from('Randomized controlled trials'));
const before=draft(source), next=structuredClone(before);
for (const q of next.questions) q.answer='This benchmark checks the study design requirement only';
const ir=reviewDraft(next,before,source,true);
const version={id,status:'locked',version:1,ir};
const scopes={[ir.rules[0].id]:{measure:ir.rules[0].field==='design'?'category':'concept',subject:triageScope,arm:'all',population:'study'}};

for(const [i,pair] of records.entries()){
  if(!Array.isArray(pair)||pair.length!==2||!pair.every(x=>typeof x==='string'))throw Error('Only title/abstract pairs accepted');
  const [title,abstract]=pair;
  const record={schemaVersion:1,id:id.slice(0,-6)+String(i+1).padStart(6,'0'),projectId:id,authors:[],keywords:[],meshTerms:[],publicationTypes:[],externalId:null,doi:null,pmid:null,title,abstract:abstract||null};
  const {decision}=await screenOne({version,scopes,record,initial:true,exclusionOnly:false,allowModel:false});
  runs.workbench.push(decision.status);
  runs.exercise.push(JSON.parse(screenDesign(gate,title,abstract)).status);
}
process.stdout.write(JSON.stringify(runs));
