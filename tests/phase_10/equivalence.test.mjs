import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {comparison} from './cases.mjs';

// Frozen on de3565e. Each digest covers a title and 20 abstract variants,
// including null. A changed explanation or citation fails even if totals match.
const baseline = JSON.parse(readFileSync(new URL('./baseline.json',import.meta.url)));
test('Phase 10 preserves decisions, tags, witnesses and queues in 640 synthetic cases', async () => {
  const rows = await comparison();
  assert.equal(rows.length,640);
  const groups = Object.groupBy(rows, row => row.key.slice(0,row.key.lastIndexOf('-')));
  assert.deepEqual(Object.keys(groups), Object.keys(baseline));
  for (const [key,group] of Object.entries(groups)) {
    assert.equal(group.length,20);
    const digest=createHash('sha256').update(group.map(x=>x.hash).join('\n')).digest('hex');
    assert.equal(digest,baseline[key],key);
  }
  const totals=Object.entries(Object.groupBy(rows,row=>row.status)).map(([k,v])=>[k,v.length]);
  assert.deepEqual(Object.fromEntries(totals), {KEEP:40,EXCLUDE_SUGGESTED:96,REVIEW_REQUIRED:504});
});
