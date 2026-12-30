import {test} from 'node:test';
import assert from 'node:assert/strict';
import {harness} from '../phase_06/fixture.mjs';
import {screeningModel} from '@metascreen/llm-adapter';
import {compareTriage,summarizeWorkload} from '../../packages/moonbit-core/screening.generated.mjs';

const opts={initial:true,modelDirect:true,exclusionOnly:false};
const simulated=reply=>screeningModel({
  env:{METASCREEN_DEEPSEEK_API_KEY:'local-only-mock',METASCREEN_LLM_MODEL:'simulated'},
  fetcher:async()=>{
    const val=reply();
    if(val instanceof Response)return val;
    return Response.json({model:'simulated',choices:[{finish_reason:'stop',message:{content:JSON.stringify(val)}}],
      usage:{prompt_tokens:23,completion_tokens:12,total_tokens:35}});
  }
});

test('online numerator is per decided item, with pending and exclusion separated from a cache-only replay',async t=>{
  let n=0;
  const h=await harness(9,simulated(()=>({G1:[-1,0,1][n++]})));
  t.after(h.close);
  const job=await h.create({...opts,cache:'use'});
  const queued=await h.get(job);
  assert.equal(queued.workload.review_rate,undefined);
  assert.equal(queued.workload.remaining,9);
  await h.post(job+'/start');
  const first=await h.wait(job);
  assert.equal(first.deterministic,6);
  assert.equal(first.validCalls,3);
  assert.equal(first.workload.live,3);
  assert.equal(first.workload.review_rate,1/9);
  assert.equal(first.workload.live_review_rate,1/3);
  assert.deepEqual(first.workload.live_decisions,{keep:1,exclude:1,review:1});
  const copy=await h.create({...opts,cache:'use'});
  await h.post(copy+'/start');
  const second=await h.wait(copy);
  assert.equal(n,3);
  assert.equal(second.decisionHits,9);
  assert.equal(second.workload.review_rate,first.workload.review_rate);
  assert.equal(second.workload.live,0);
  assert.equal(second.workload.live_review_rate,undefined);
});

test('a rejected schema stays unresolved and cannot be reported as valid online coverage',async t=>{
  const h=await harness(1,simulated(()=>({G1:-500})));
  t.after(h.close);
  const job=await h.create(opts);
  await h.post(job+'/start');
  const j=await h.wait(job);
  assert.equal(j.schemaErrors,1);
  assert.equal(j.modelItems,1);
  assert.equal(j.validCalls,0);
  assert.equal(j.workload.live,0);
  assert.equal(j.workload.review_rate,1);
  assert.equal(j.workload.live_review_rate,undefined);
});

test('a failed item is outside the decision denominator and cannot lower the unresolved workload',async t=>{
  const h=await harness(1,simulated(()=>new Response(null,{status:400})));
  t.after(h.close);
  const job=await h.create({...opts,maxRetries:0});
  await h.post(job+'/start');
  const j=await h.wait(job,'COMPLETED_WITH_ERRORS');
  assert.equal(j.failed,1);
  assert.equal(j.workload.completed,0);
  assert.equal(j.workload.review_rate,undefined);
  assert.equal(j.workload.unresolved_rate,1);
});

test('paired audit reports individual recall regressions even when total errors agree',()=>{
  const audit=JSON.parse(compareTriage('1110','EKRR','RKEE'));
  assert.equal(audit.after_retention,audit.before_retention);
  assert.equal(audit.recovered,1);
  assert.equal(audit.newly_missed,1);
  assert.equal(audit.review_resolved,2);
  assert.equal(audit.after_automatic_recall,1/3);
  assert.equal(compareTriage('0','ER','R'),'null');
  assert.equal(summarizeWorkload('{}'),'null');
});

test('title-only citation audit with available abstract respects human decisions, undo and evidence source',async t=>{
  let n=0;
  const h=await harness(6,simulated(()=>({G1:++n===1?-1:-2})));
  t.after(h.close);
  const job=await h.create(opts);
  await h.post(job+'/start');
  const result=await h.wait(job);
  assert.equal(result.exclude,4);
  const route=h.base+'/records?queue=1&state=title_citation';
  const listed=await h.get(route);
  assert.equal(listed.total,1);
  const {id,run,revision}=listed.items[0];
  await h.post(h.base+'/decide',{items:[{id,run,revision}],reviewer:'Tester',action:'keep',reason:'checked'});
  assert.equal((await h.get(route)).total,0);
  const manual=await h.get(h.base+'/records?queue=1&state=confirmed');
  await h.post(h.base+'/decide',{items:[{id,run,revision:manual.items[0].revision}],reviewer:'Tester',action:'undo',reason:'undo'});
  assert.equal((await h.get(route)).total,1);
  assert.equal((await h.get(job)).exclude,4);
});

import {readFileSync} from 'node:fs';
import {referenceMetrics} from '../../packages/moonbit-core/screening.generated.mjs';
test('online snapshots reconcile per-record actions, valid model responses and title-only subgroups',()=>{
  const read=kind=>JSON.parse(readFileSync('docs/online-'+kind+'.json','utf8'));
  const decisions=read('decisions'),results=read('results'),usage=read('usage');
  const tables=Object.values(results);
  const all=tables.map(g=>g.all), titles=tables.map(g=>g.titleOnly);
  const abstracts=JSON.parse(referenceMetrics(JSON.stringify(all),JSON.stringify(titles)));
  assert.equal(abstracts.counts.records,2655);
  for(const [key,groups] of Object.entries(results)){
    const {decisions:codes,paths}=decisions[key];
    assert.equal(codes.length,paths.length);
    assert.match(codes,/^[KER]+$/);
    assert.match(paths,/^[AVL]+$/);
    assert.equal(usage[key].events.ok,paths.split('A').length-1);
    assert.equal(usage[key].sent,Object.values(usage[key].events).reduce((a,b)=>a+b,0));
    for(const [column,code] of [...'KER'].entries()){
      const sum=m=>m[0][column]+m[1][column];
      assert.equal(sum(groups.all),[...codes].filter(x=>x===code).length);
      assert.equal(sum(groups.validAPI),[...codes].filter((x,i)=>x===code&&paths[i]==='A').length);
    }
  }
});
