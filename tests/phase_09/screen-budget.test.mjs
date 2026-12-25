import {test} from 'node:test';
import assert from 'node:assert/strict';
import {batchDefaults,batchTotals,trialBudget} from '../../apps/web/src/screenBudget.ts';
import {harness,mock} from '../phase_06/fixture.mjs';

test('large batch and trial budgets stay separate and never lower a larger job limit',()=>{
  assert.deepEqual(batchDefaults,{callBudget:18000,tokenBudget:30000000});
  assert.deepEqual(trialBudget,{callBudget:10,tokenBudget:60000});
  assert.deepEqual(batchTotals(10,60000),batchDefaults);
  assert.deepEqual(batchTotals(20000,40000000),{callBudget:20000,tokenBudget:40000000});
});

test('an old limited job waits for confirmation and continues without reprocessing finished items',async t=>{
  const h=await harness(12,mock());
  t.after(h.close);
  const job=await h.create({callBudget:1,tokenBudget:60000,concurrency:1});
  await h.post(job+'/start');
  const paused=await h.wait(job,'PAUSED');
  assert.equal(paused.calls,1);
  assert.equal(paused.reason,'call_budget');
  const totals=batchTotals(paused.callBudget,paused.tokenBudget);
  assert.equal((await h.get(job)).callBudget,1);
  await h.post(job+'/resume',totals);
  const done=await h.wait(job);
  assert.equal(done.callBudget,18000);
  assert.equal(done.tokenBudget,30000000);
  assert.equal(done.processed,12);
  assert.equal(done.failed,0);
  assert.equal(done.calls,12);
});
