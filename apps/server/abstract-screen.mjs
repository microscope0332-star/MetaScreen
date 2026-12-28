import {abstractRequest} from '../../packages/llm-adapter/abstract-screen.mjs';
import {assembleAbstract} from '@metascreen/literature-parser';
import {checkAbstractProof,unsafeAbstract,confirmAbstractProof} from '../../packages/moonbit-core/triage.generated.mjs';

const services=Object.freeze({assembleAbstract});

// Node handles transport and retries. Both reads use the same source coordinates.
export async function screenExclusion({adapter,record,items,strict}){
 const events=[],responses=[];
 const finish=(validation,fact=null)=>({events,responses,validation,fact});
 if(!items.length)return finish('no_eligible_clause');
 if(unsafeAbstract(record,items))return finish('unsafe_attribution');
 let n=0;
 for(;n<2;n++){
   const {lines,messages,validate}=abstractRequest(record,items,n);
   if(lines.length>101)return finish('source_limit');
   const result=await adapter.request(messages,validate).catch(e=>{if(strict)throw e;return {error:'adapter_failure',events:[]};});
   events.push(...result.events);
   const failure=result.error??(!validate(result.value)?'schema':null);
   if(failure){if(strict&&!['schema','invalid_json','incomplete'].includes(failure))throw Error(failure);return finish('model_'+failure);}
   const p=result.value;
   responses.push(p);
   if(!p.rule)return finish(n?'possible_eligibility':'no_explicit_exclusion');
   const issue=checkAbstractProof(services,record,items,lines,p);
   if(issue)return finish(issue);
   if(!n)continue;
   const {validation,fact}=confirmAbstractProof(record,items,lines,responses[0],p);
   return finish(validation,fact);
 }
}
