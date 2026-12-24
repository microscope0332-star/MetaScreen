import {randomUUID} from 'node:crypto';
import {setTimeout as sleep} from 'node:timers/promises';
import assert from 'node:assert/strict';
import {createProject,openDatabase} from '@metascreen/database';
import {parseSource} from '@metascreen/document-parser';
import {importDocument,appendVersion} from '../../packages/database/criteria.mjs';
import {importLiterature} from '../../packages/database/literature.mjs';
import {screeningModel} from '@metascreen/llm-adapter';
import {buildApp} from '../../apps/server/app.mjs';
import {fixture} from '../phase_05/fixture.mjs';

export const secret='private-fake-token';
export function mock(hook=()=>{},model='synthetic-v1',budget) {
  let calls=0;
  return screeningModel({env:{METASCREEN_DEEPSEEK_API_KEY:secret,METASCREEN_LLM_MODEL:model},budget,
    fetcher:async(url,{body,signal})=>{
      const {record}=JSON.parse(JSON.parse(body).messages[1].content);
      const index=Number(record.title.split(' ').at(-1));
      const injected=await hook(++calls,index,signal,record);
      if(injected)return injected;
      const n=index%3===0?null:index%3===1?8:16;
      const facts=[{record_id:record.record_id,fact_id:'f1',criterion_id:'count',field:'count',
        extracted_value:n,unit:'',population_scope:'study',group_scope:'all',measure:'sample_size',subject:'participants',
        assertion_status:n===null?'NOT_REPORTED':'REPORTED',uncertainty_reason:'',
        evidence:n?[{quote:'We enrolled '+n+' patients.',occurrence:1,source_field:'abstract'}]:[]}];
      return Response.json({model:model+'-build1',choices:[{finish_reason:'stop',message:{content:JSON.stringify({facts})}}],
        usage:{prompt_tokens:23,completion_tokens:12,total_tokens:35}});
    }});
}
export async function seed(db,n) {
  const project=createProject(db,'SYNTHETIC').id;
  const {scopes,version:{ir}}=fixture(['count']);
  const bytes=Buffer.from(ir.rules[0].quote);
  const documentId=importDocument(db,project,bytes,await parseSource('test.txt',bytes),ir);
  appendVersion(db,documentId,1,'lock',x=>x);
  const ris=Array.from({length:n},(_,i)=>'TY  - JOUR\nTI  - SYNTHETIC '+i+'\nAB  - Methods: '+
    (i%3===0?'Sample size unavailable.':'We enrolled '+(i%3===1?8:16)+' patients.')+'\nER  - \n').join('');
  const batch=importLiterature(db,project,Buffer.from(ris),{filename:'test.ris'});
  assert.equal(batch.imported,n);
  const body={documentId,version:2,scopes,confirmedScopes:true,trustedFields:[],allowModel:true,requestId:randomUUID(),
    allActive:true,callBudget:n+1000,tokenBudget:2e9,maxRetries:2,requestsPerSecond:1000,timeoutMs:500,concurrency:4};
  return {project,body,batch};
}
export async function harness(n=3,adapter=mock(),file=':memory:',existing=null) {
  const db=openDatabase(file);
  const {project,body,batch}=existing??await seed(db,n);
  const app=buildApp({db,adapter});
  await app.ready();
  const base='/api/projects/'+project,root=base+'/screening-jobs';
  const post=async(url,payload={},status=200)=>{
    const r=await app.inject({method:'POST',url,headers:{host:'localhost',origin:'http://localhost'},payload});
    assert.equal(r.statusCode,status,r.body.slice(0,250));return r.json();
  };
  const get=async url=>{const r=await app.inject(url);assert.equal(r.statusCode,200);return r.json();};
  async function create(opts={}) {
    const job=await post(root,{...body,requestId:randomUUID(),...opts},201);
    return root+'/'+job.id;
  }
  async function wait(url,expected='COMPLETED',ms=12000) {
    const start=Date.now(),id=url.split('/').at(-1);
    const stmt=db.prepare('SELECT status FROM screening_jobs WHERE id=?');
    while(Date.now()-start<ms) {
      const {status}=stmt.get(id);
      if(status===expected)return get(url);
      if(!['RUNNING','CANCELLING'].includes(status))break;
      await sleep(n>100?100:10);
    }
    const state=await get(url);
    assert.fail(JSON.stringify([state.status,state.reason,state.succeeded,state.failed,(await get(url+'/logs?limit=2'))]));
  }
  return {db,app,base,root,post,get,create,wait,body,project,batch,close:async()=>{await app.close();db.close();}};
}
