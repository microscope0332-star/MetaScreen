// Offline, single-criterion regression on the public Raynaud's test fixture.
// Reference labels stay outside screenOne. This tests design triage, not the full review.
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {screenOne} from '../apps/server/hybrid.mjs';
import {parseSource,draft,reviewDraft} from '@metascreen/document-parser';
import {triageScope} from '../packages/shared-schema/trial-eligibility.mjs';

const file=process.argv[2];
if(!file) throw Error('Usage: node scripts/check-public-cohort.mjs <raynauds_extended.csv>');
const hash=data=>createHash('sha256').update(data).digest('hex');
assert.equal(hash(readFileSync(file)),'9b410f1e760354190b151c145ef89873547ec58bcd085c2bfc20d27db801c840');
const py=spawnSync(process.platform==='win32'?'python':'python3',['-X','utf8','-c',
  'import csv,json,sys\nwith open(sys.argv[1],encoding="utf-8-sig",newline="") as f: print(json.dumps(list(csv.DictReader(f))))',file],
  {encoding:'utf8',maxBuffer:32*1024*1024});
if(py.status!==0) throw Error(py.stderr || 'Python 3 required');
const rows=JSON.parse(py.stdout);
assert.equal(rows.length,849);
const id='11111111-1111-4111-8111-111111111111';
const source=await parseSource('trial.txt',Buffer.from('Parallel randomized controlled trials'));
const before=draft(source), next=structuredClone(before);
for (const q of next.questions) q.answer='This benchmark checks the study design requirement only';
const ir=reviewDraft(next,before,source,true);
const version={id,status:'locked',version:1,ir};
const scopes={[ir.rules[0].id]:{measure:ir.rules[0].field==='design'?'category':'concept',subject:triageScope,arm:'all',population:'study'}};
const totals={Included:{},Excluded:{}};
const results=[];
const start=performance.now();
for(const [i,row] of rows.entries()){
  const record={schemaVersion:1,id:id.slice(0,-6)+String(i+1).padStart(6,'0'),projectId:id,authors:[],keywords:[],meshTerms:[],publicationTypes:[],externalId:null,doi:null,pmid:null,title:row.title,abstract:row.abstract||null};
  const {decision,machineTags,triage}=await screenOne({version,scopes,record,initial:true,exclusionOnly:false,allowModel:false});
  const group=totals[row['TiAb Tag']];
  group[decision.status]=(group[decision.status]??0)+1;
  results.push(hash(JSON.stringify([decision,machineTags,triage])));
}
const digest=hash(results.join('\n'));
console.log(JSON.stringify({records:results.length,totals,digest,elapsedMs:Math.round(performance.now()-start)}));
// Frozen from f3a7ad5 before the native protocol change.
assert.equal(digest,'676bac51ced57a64356ff61a2a08b62d4608d463b9b59c84a393ca7be212d851');
