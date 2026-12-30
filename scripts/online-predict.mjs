// Only the three published inputs. Never read reference labels or project databases.
import fs from 'node:fs';
import {resolve,join} from 'node:path';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {protocol} from './online-protocol.mjs';
import {screenOne} from '../apps/server/hybrid.mjs';
import {ledger,screeningModel} from '@metascreen/llm-adapter';
import {setTimeout as delay} from 'node:timers/promises';

const [dir,mode,cap]=process.argv.slice(2);
if(!dir||!['--dry','--live'].includes(mode))throw Error('Expected cache directory and --dry or --live <token cap>');
const live=mode==='--live', limit=Number(cap);
if(live&&(!Number.isSafeInteger(limit)||limit<=0||!process.env.METASCREEN_DEEPSEEK_API_KEY))throw Error('Set the key and an explicit positive token cap');
const cache=resolve(dir), digest=s=>createHash('sha256').update(s).digest('hex');
const expected=JSON.parse(fs.readFileSync(new URL('./online-files.json',import.meta.url)));
const budget=live?ledger(join(cache,'online-usage.json'),limit):null;
const adapter=screeningModel({budget,maxOutputTokens:512,env:{
  METASCREEN_DEEPSEEK_API_KEY:live?process.env.METASCREEN_DEEPSEEK_API_KEY:undefined,
  METASCREEN_LLM_MODEL:'deepseek-flash',METASCREEN_LLM_TIMEOUT_MS:60000,METASCREEN_LLM_RETRIES:1}});
const codes={KEEP:'K',EXCLUDE_SUGGESTED:'E',REVIEW_REQUIRED:'R'};
const output={};
for(const [key,spec] of Object.entries(expected)){
  const {records,criteria}=JSON.parse(fs.readFileSync(join(cache,key+'.json')));
  assert.equal(digest(JSON.stringify([criteria,records])),spec.input,'input mismatch');
  const {uid,version,scopes,program,plan}=protocol(key,criteria);
  assert.equal(digest(JSON.stringify(plan.clauses)),spec.gates,'protocol mismatch');
  const result={order:digest(records.map(r=>r[0]).join('\n')),decisions:'',paths:''};
  output[key]=result;
  if(!live){console.log(key,records.length,Object.keys(plan.clauses).length);continue;}
  const journal=join(cache,key+'-online.jsonl');
  if(fs.existsSync(journal)){
    for(const line of fs.readFileSync(journal,'utf8').trim().split('\n').filter(Boolean)){
      const x=JSON.parse(line);
      assert(x.input===spec.input&&x.gates===spec.gates&&x.i===result.paths.length&&x.i<records.length);
      assert(/^[KER]$/.test(x.code)&&/^[AVL]$/.test(x.path));
      result.decisions+=x.code;result.paths+=x.path;
    }
  }
  for(let i=result.paths.length;i<records.length;i++){
    const [id,title,abstract]=records[i];
    const record={schemaVersion:1,id:uid(key+id),projectId:uid(key),title,abstract:abstract||null,
      authors:[],keywords:[],doi:null,pmid:null,externalId:null};
    const s=await screenOne({version,scopes,program,record,initial:true,exclusionOnly:false,modelDirect:true,
      adapter,allowModel:true,strict:true});
    const code=codes[s.decision.status];
    assert(code);
    const path=s.model.events.some(e=>e.status==='ok')?'A':s.model.events.length?'V':'L';
    fs.appendFileSync(journal,JSON.stringify({input:spec.input,gates:spec.gates,i,code,path,events:s.model.events})+'\n');
    result.decisions+=code;result.paths+=path;
    await delay(150);
  }
}
if(live)fs.writeFileSync(join(cache,'online-decisions.json'),JSON.stringify(output),{flag:'wx'});
