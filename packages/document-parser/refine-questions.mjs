import {readFileSync} from 'node:fs';
import {ask} from '../llm-adapter/index.mjs';
import {validReviewCard} from '../shared-schema/criteria-ir-v2.mjs';
import {questionReview} from './question-review.mjs';

const prompt=readFileSync(new URL('../../prompts/review_questions.v1.md',import.meta.url),'utf8');

export async function refineQuestions(source,ir,options){
  const current=questionReview({...ir,reviewCards:undefined},source);
  const pending=current.filter(c=>c.kind==='decision');
  if(!pending.length)return {...ir,reviewCards:[]};
  const questions=pending.map((c,index)=>({index,question:c.title,paragraphs:c.sources}));
  const paragraphs=source.blocks.map(b=>b.text);
  const rules=ir.rules.map(({p,quote,description,category,stage,required})=>({p,quote,description,category,stage,required}));
  const raw=await ask([{role:'system',content:prompt},{role:'user',content:JSON.stringify({paragraphs,rules,questions})}],
    {...options,maxTokens:6000,timeout:150000});
  if(!Array.isArray(raw.groups)||!raw.groups.length)throw Error('invalid_extraction');
  const cards=[],used=new Set();
  for(const item of raw.groups){
    const indices=item?.members;
    if(!Array.isArray(indices)||!indices.length||indices.some(i=>!Number.isInteger(i)||!pending[i]||used.has(i))||new Set(indices).size!==indices.length)throw Error('invalid_extraction');
    const members=indices.map(i=>pending[i]);
    const card={kind:'decision',ids:members.flatMap(c=>c.ids),sources:[...new Set(members.flatMap(c=>c.sources))],
      title:item.title,example:item.example,choices:item.choices};
    if(!validReviewCard(card)||card.choices.length<2||!card.example.trim()||!card.title.trim()||card.choices.some(s=>!s.trim()))throw Error('invalid_extraction');
    indices.forEach(i=>used.add(i));cards.push(card);
  }
  // Omitted checks are still rendered and enforced by the local planner.
  return {...ir,reviewCards:cards};
}
