import {compileCriteria,evaluateRecord} from '@metascreen/moonbit-core';
import {sourceLines} from '../../packages/llm-adapter/panel-screen.mjs';
import {createHash} from 'node:crypto';

// Isolated, version-bound title/abstract test. Each required group is a
// complete condition, including any alternatives and applicable exceptions.
// Bounds and exact quotes are checked here. The caller records whether
// the interpretation was direct from the model or independently verified.
export function initialPanel({groups,required,blocks,sourceVersion}){
 const rules=required.map((id,i)=>{
  const refs=groups[id];
  if(!refs?.length||!refs.every(n=>blocks[n]?.text?.trim()))throw Error('missing_clause');
  const quote=refs.map(n=>blocks[n].text).join('\n');
  return {id,p:refs[0],quote,description:quote,category:'other',type:'include',stage:'abstract',
    mode:'hybrid',required:true,field:'concept',op:'exists',value:true,unit:'',en:id,
    reasonCode:'gate_'+id,unknownPolicy:'review',ambiguityFlags:[]};
 });
 const tags=rules.map((r,i)=>({reasonCode:r.reasonCode,priority:i+1,status:'enabled',relatedCriterionIds:[r.id],
  labelZh:r.id,labelEn:r.id,description:r.quote,sourceText:r.quote,origin:'explicit'}));
 const ir={schemaVersion:2,framework:'PICO',method:'title_abstract_panel',rules,tags,questions:[],
  tree:rules.length===1?{atom:rules[0].id}:{op:'AND',children:rules.map(r=>({atom:r.id}))}};
 const scopes=Object.fromEntries(required.map(id=>[id,{subject:'required_'+id,measure:'concept',population:'study',arm:'all'}]));
 const id=createHash('sha256').update(JSON.stringify([sourceVersion,ir,scopes])).digest('hex')
  .replace(/^(.{8})(.{4}).(.{3}).(.{3})(.{12}).*$/,'$1-$2-4$3-8$4-$5');
 const version={id,status:'locked',version:1,ir};
 const program=compileCriteria(version,scopes);
 function decide(record,findings,checks=[]){
  const sources={title:record.title};
  if(record.abstract)sources.abstract=record.abstract;
  const lines=sourceLines(record),facts=[],evidence=[];
  for(const {key,support,indices} of findings){
   if(!required.includes(key)||typeof support!=='boolean'||!Array.isArray(indices)||!indices.length)throw Error('bad_witness');
   const evidenceIds=[...new Set(indices)].map(n=>{
    const line=lines[n];
    if(!Number.isSafeInteger(n)||!line?.text||sources[line.field].slice(line.start,line.start+line.text.length)!==line.text)throw Error('bad_line');
    const id='span_'+evidence.length;
    evidence.push({id,criterionId:key,recordId:record.id,field:line.field,quote:line.text,start:line.start,end:line.start+line.text.length});
    return id;
   });
   facts.push({criterionId:key,field:'concept',status:support?'reported':'negated',value:support?true:null,unit:'',
    scope:scopes[key],role:'study',origin:'verified',evidenceIds});
  }
  const result=evaluateRecord(program,{schemaVersion:1,stage:'abstract',record:{id:record.id,sources},facts,evidence},checks);
  if(result.evidenceErrors.length||result.evidence.some(e=>e.match?.method!=='exact'))throw Error('bad_quote');
  return result;
 }
 return {version,scopes,program,decide};
}

