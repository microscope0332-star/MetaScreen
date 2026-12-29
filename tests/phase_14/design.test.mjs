import test from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {poolTriage} from '../../packages/moonbit-core/screening.generated.mjs';

const predict=batch=>spawnSync(process.execPath,['scripts/predict-design.mjs'],{input:JSON.stringify(batch),encoding:'utf8'});
test('offline design comparison uses real branches and keeps the original protocol separate',()=>{
  const batch=readFileSync('examples/screening-demo.ris','utf8').split(/^ER  -.*$/m).filter(x=>x.trim())
    .map(x=>[x.match(/^TI  - (.+)/m)[1],x.match(/^AB  - (.+)/m)?.[1]??'']);
  const result=predict(batch);
  assert.equal(result.status,0,result.stderr);
  const {exercise,workbench}=JSON.parse(result.stdout);
  assert.deepEqual(exercise,['KEEP','EXCLUDE_SUGGESTED','EXCLUDE_SUGGESTED','EXCLUDE_SUGGESTED','REVIEW_REQUIRED','REVIEW_REQUIRED']);
  const review='REVIEW_REQUIRED';
  assert.deepEqual(workbench,[review,review,'EXCLUDE_SUGGESTED',review,review,review]);
});
test('benchmark prediction refuses extra fields including reference answers',()=>{
  const run=predict([['Study','',1]]);
  assert.notEqual(run.status,0);
  assert.match(run.stderr,/Only title\/abstract/);
});
test('published pooled counts preserve positives and denominators for both methods',()=>{
  const reports=Object.values(JSON.parse(readFileSync('docs/design-results.json','utf8')));
  for(const mode of ['workbench','exercise']){
    for(const review of reports){
      assert.equal(review.matrix[mode].flat().reduce((a,b)=>a+b),review.records);
      assert(review.missing_abstract<=review.records);
    }
    const pool=JSON.parse(poolTriage(JSON.stringify(reports.map(r=>r.matrix[mode]))));
    assert.equal(pool.records,4738);
    assert.equal(pool.positives,114);
    assert.equal(pool.positive_excluded,0);
    assert.equal(pool.positive_pending,mode==='workbench'?114:109);
    assert.deepEqual([pool.kept,pool.excluded,pool.pending],mode==='workbench'?[28,96,4614]:[112,47,4579]);
  }
});
