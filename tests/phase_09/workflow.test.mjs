import { test } from 'node:test';
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {openDatabase,createProject} from '@metascreen/database';
import {validateCriteria} from '@metascreen/moonbit-core';
import {parseSource} from '../../packages/document-parser/source.mjs';
import {draft,reviewDraft,treeError} from '../../packages/document-parser/rules.mjs';
import {questionReview} from '../../packages/document-parser/question-review.mjs';
import {answerDecision,grouping,reconcile} from '../../packages/document-parser/eligibility.mjs';
import {planImport,importSelected} from '../../apps/server/ne-import.mjs';
import {directPlan} from '../../apps/server/direct-initial.mjs';

const parse=text=>parseSource('demo.txt',Buffer.from(text));
test('grouping is preserved, exceptions are separate and the approved tree compiles',async()=>{
  const source=await parse('纳入标准\n1. 成年人\n2. 干预措施：\n- 步行\n- 骑行\n3. 至少报告以下一项结局：\n- 睡眠质量\n- 睡眠时长\n- 疲劳\n排除标准\n1. 研究方案\n2. 仅有动物数据\n3. 数据重复发表\n补充：\n- 记录地区');
  const initial=draft(source);
  const cards=questionReview(initial,source).filter(c=>c.kind==='decision');
  assert.equal(cards.length,1);
  assert.equal(cards[0].title,grouping);
  assert.equal(treeError(initial),null);
  assert.throws(()=>reviewDraft(structuredClone(initial),initial,source,true),/unresolved_review/);
  const q=initial.questions.find(x=>x.id===cards[0].id);
  for(const [i,op] of ['OR','AND'].entries()){
    const ir=answerDecision(structuredClone(initial),source,q,cards[0].choices[i]);
    assert.equal(ir.tree.children[1].op,op);
    assert.equal(ir.tree.children[2].op,'OR');
    assert.equal(ir.tree.children[2].children.length,3);
    assert.deepEqual(ir.tree.children.slice(-2).map(c=>c.op),['NOT','NOT']);
    assert(!ir.rules.some(r=>r.required&&['cross_record','extraction'].includes(r.stage)));
    const version={id:randomUUID(),version:1,status:'locked',ir:reviewDraft(ir,initial,source,true)};
    assert.equal(validateCriteria(version).valid,true);
    for(const tag of version.ir.tags)tag.status='enabled';
    const plan=directPlan(version);
    assert.equal(Object.keys(plan.clauses).length,5);
    assert.equal(plan.ids.G3.length,3);
    assert.match(plan.clauses.G2,new RegExp(' '+op+' '));
  }
});
test('an unheaded line becomes an exclusion or optional background without duplicate rules',async()=>{
  const source=await parse('纳入运动试验\n观察性研究');
  const ir=draft(source);
  const q=ir.questions.find(x=>x.p===1);
  assert(q);
  const exclude=answerDecision(ir,source,q,'用作排除条件');
  assert.equal(exclude.tree.children[1].op,'NOT');
  assert.equal(exclude.rules[1].type,'exclude');
  const bg=answerDecision(exclude,source,q,'仅作背景或后续提取');
  assert.equal(bg.rules[1].required,false);
  assert.equal(bg.tree.atom,ir.rules[0].id);
  assert.equal(treeError(bg),null);
  assert.equal(reconcile(bg.tree,[]),null);
});
test('human scope choices reach the direct gates, deferrals are never auto-decided',async()=>{
  const source=await parse('纳入标准\n1. 队列研究（样本量 n≥50）\n2. 运动干预');
  const initial=draft(source);
  for(const answer of ['所有研究设计均按总样本量判断','逐篇复核']){
    const ir=structuredClone(initial);
    ir.questions.forEach(q=>q.answer=answer);
    ir.tags.forEach(t=>t.status='enabled');
    const plan=directPlan({id:randomUUID(),version:1,status:'locked',ir:reviewDraft(ir,initial,source,true)});
    if(answer==='逐篇复核'){
      assert.equal(plan.canKeep,false);
      assert.equal(Object.keys(plan.ids).length,1);
    }else assert.match(plan.clauses.G1,/总样本量/);
  }
});
test('cross-page import verifies the selection, handles the last page and retries without duplicates',async()=>{
  const db=openDatabase(':memory:');
  try{
    const {id:p}=createProject(db,'test');
    const items=Array.from({length:103},(_,i)=>({uid:randomUUID(),title:'Synthetic '+i}));
    const lib={id:randomUUID()},key='test',category=0,total=items.length;
    const m={guard:async()=>lib,page:async(k,c,page)=>({total,items:items.slice((page-1)*50,page*50)}),
      get:async(id,uid)=>({uid,fields:{Title:items.find(x=>x.uid===uid).title,Abstract:'Synthetic abstract.'}})};
    const {pages}=await planImport(m,{key,category,total});
    assert.equal(pages.length,3);
    const run=(i,c=0)=>importSelected(db,p,m,{key,category:c,page:i+1,pageDigest:pages[i]});
    await assert.rejects(run(0,33),/mcp_selection/);
    assert.equal((await run(0)).imported,50);
    assert.equal((await run(0)).unchanged,50);
    items.reverse();
    await assert.rejects(run(1),/mcp_selection/);
    items.reverse();
    assert.equal((await run(1)).imported,50);
    assert.equal((await run(2)).imported,3);
    assert.equal(db.prepare('select count(*) as n from literature_records').get().n,total);
    items[100]=items[1];
    await assert.rejects(planImport(m,{key,category,total}),/mcp_identity/);
  } finally {db.close();}
});
