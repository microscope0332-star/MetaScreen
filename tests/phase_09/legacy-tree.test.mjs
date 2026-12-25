import {test} from 'node:test';
import assert from 'node:assert/strict';
import {openDatabase,createProject} from '@metascreen/database';
import {importDocument,readVersion,versions} from '../../packages/database/criteria.mjs';
import {parseSource} from '../../packages/document-parser/source.mjs';
import {annotate,question,recoverLegacyDraft,reviewDraft,treeError} from '../../packages/document-parser/rules.mjs';
import {answerDecision,legacyConflict,legacyChoices} from '../../packages/document-parser/eligibility.mjs';
import {questionReview} from '../../packages/document-parser/question-review.mjs';
import {buildApp} from '../../apps/server/app.mjs';

const bytes=Buffer.from('纳入标准\n1. 成年人\n2. 步行试验（样本量 n≥20）\n排除标准\n1. 混合研究无法分组\n2. 仅有方案\n补充：\n- 提取地区');
const source=await parseSource('legacy.txt',bytes);
function oldDraft(){
  const rules=source.blocks.filter(b=>!b.sectionTitle).map(({index:p,text})=>annotate({
    id:'p'+p,p,quote:text,description:text,category:'other',type:'context',stage:'fulltext',
    mode:'semantic',required:false,field:'other',op:'semantic_match',value:text,unit:'',en:'Manual assessment'
  }));
  const questions=rules.map(r=>({...question(r.p,'请人工拆解本段，或确认它仅提供背景信息。'),
    answer:r.p===1?'用作筛选条件':'仅作背景或后续提取'}));
  questions.push({...question(2,'样本量阈值适用于哪些设计、组别或亚组？'),answer:'按研究总人数'});
  return {schemaVersion:2,framework:'待分类',method:'manual',tree:null,rules,questions,tags:[]};
}
test('opening a legacy draft appends one tree and keeps matching replies and immutable history',async t=>{
  const db=openDatabase(':memory:'),app=buildApp({db});
  t.after(async()=>{await app.close();db.close()});
  const project=createProject(db,'test'),old=oldDraft();
  const doc=importDocument(db,project.id,bytes,source,old);
  const url='/api/projects/'+project.id+'/documents/'+doc+'/prepare';
  const post=()=>app.inject({method:'POST',url,headers:{origin:'http://localhost:80',host:'localhost:80'},payload:{}});
  const results=await Promise.all([post(),post()]);
  assert.deepEqual(results.map(r=>r.json().changed).sort(),[false,true]);
  assert.equal(versions(db,doc).length,2);
  assert.deepEqual(readVersion(db,doc,1).ir,old);
  const latest=readVersion(db,doc,2);
  assert.equal(latest.status,'draft');
  const {ir}=latest;
  assert.equal(treeError(ir),null);
  assert.equal(ir.tags.length,4);
  assert(ir.questions.some(q=>q.answer==='按研究总人数'));
  const conflicts=questionReview(ir,source).filter(c=>c.title===legacyConflict);
  assert.equal(conflicts.length,1);
  assert.equal(conflicts[0].sources.length,3);
  assert.throws(()=>reviewDraft(structuredClone(ir),ir,source,true),/unresolved_review/);
  for(const [i,value] of legacyChoices.entries()){
    const fresh=structuredClone(ir);
    const updated=answerDecision(fresh,source,fresh.questions.find(q=>q.text===legacyConflict),value);
    assert.equal(reviewDraft(updated,ir,source,true).tags.length,i?1:4);
    assert.equal(treeError(updated),null);
  }
});
test('automatic recovery leaves manual edits, existing trees and already upgraded rules alone',()=>{
  const edited=oldDraft();
  edited.rules[0].description='自定义描述';
  assert.equal(recoverLegacyDraft(source,edited),null);
  assert.equal(recoverLegacyDraft(source,{...oldDraft(),tree:{atom:'p1'}}),null);
  const recovered=recoverLegacyDraft(source,oldDraft());
  assert.equal(recoverLegacyDraft(source,recovered),null);
});
