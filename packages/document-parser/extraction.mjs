import {trialParagraph} from './trial-eligibility.mjs';
import {directedList} from './directed-list.mjs';
import {refineQuestions} from './refine-questions.mjs';
import {draft,treeError} from './rules.mjs';
import {extractCriteria,repairTree,promptVersion} from '../llm-adapter/criteria.mjs';

export async function generateDraft(source,options,observe=()=>{}){
  const exact=trialParagraph(source);
  if(exact)return draft(source,exact,'trial-eligibility.v1');
  const raw=await extractCriteria(source,options);
  // For explicitly headed lists the source fixes the group boundaries.
  // Keep the model's unresolved questions, never its optionalisation of OR leaves.
  const local=directedList(source);
  if(local){
    if(!Array.isArray(raw.questions)||!Array.isArray(raw.rules)||!raw.rules.length)throw Error('invalid_extraction');
    observe('source_list');
    local.questions.push(...raw.questions);
    return draft(source,local,promptVersion+'+directed-list.v1');
  }
  const ir=draft(source,raw,promptVersion);
  if(!ir.tree&&ir.rules.some(r=>r.required)){
    observe('tree_rejected');
    try{
      const fixed=await repairTree(source,ir.rules.filter(r=>r.required),options);
      if(!treeError({...ir,tree:fixed.tree})){
        ir.tree=fixed.tree;
        observe('tree_repaired');
      }
    }catch(e){observe('tree_repair_'+e.message);}
  }
  observe('questions');
  try{return await refineQuestions(source,ir,options);}
  catch(e){observe('question_review_'+e.message);return ir;}
}
