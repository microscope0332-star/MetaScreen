import test from 'node:test';
import assert from 'node:assert/strict';
import {duplicateGroups} from '@metascreen/moonbit-core';
import {parseSource, draft, reviewDraft, questionReview} from '@metascreen/document-parser';
import {answerDecision, grouping, groupingChoices} from '../../packages/document-parser/eligibility.mjs';

test('previous desktop group IDs remain valid for linked records in any input order', () => {
  const key = {title:'sample', authors:'ray', lead:'ray', year:2020, doi:'10.0000/example',
    pmid:'', journal:'', conflict:false, conference:false, followup:''};
  const a = {...key, id:'z', linkedIds:['2','1']};
  const b = {...key, id:'a'};
  const expected = [{
    id:'4995bc1f53da662ef4734c7186cb232781410325844bd5760ee4992b9104f0f2',
    kind:'DOI', ids:['a','z'], score:null
  }];
  assert.deepEqual(duplicateGroups('project',[a,b]), expected);
  assert.deepEqual(duplicateGroups('project',[b,a]), expected);
  assert.deepEqual(a.linkedIds,['2','1']);
  assert.notEqual(duplicateGroups('other',[a,b])[0].id, expected[0].id);
});

test('parser, question cards, editor and lock share the exclusion grouping semantics', async () => {
  const source = await parseSource('example.txt', Buffer.from(
    '纳入标准\n- 成人患者\n排除标准\n研究设计：\n- 病例报告\n- 综述'));
  const original = draft(source);
  const q = original.questions.find(x=>x.text===grouping);
  const card = questionReview(original,source).find(c=>c.id===q.id);
  assert.deepEqual(card.choices,groupingChoices);
  assert.throws(()=>reviewDraft(structuredClone(original),original,source,true), /unresolved_review/);
  for (const [i,op] of ['AND','OR'].entries()) {
    const edited = answerDecision(original,source,q,groupingChoices[i]);
    const saved = reviewDraft(edited,original,source,true);
    const branch = saved.tree.children[1];
    assert.equal(branch.op,op);
    assert.deepEqual(branch.children.map(n=>n.op),['NOT','NOT']);
    assert.deepEqual(saved.tags.map(t=>t.reasonCode),original.tags.map(t=>t.reasonCode));
  }
});
