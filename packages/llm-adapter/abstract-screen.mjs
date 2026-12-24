import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {sentences} from './study-roles.mjs';
import {criterionLabel,labelOptions} from '../shared-schema/screening-tags.mjs';
import {roleEnabled,triageScope} from '../shared-schema/trial-eligibility.mjs';
import {independentExclusion,exclusionKind} from '../shared-schema/exclusions.mjs';
const prompts=['abstract_exclusion','abstract_challenge'].map(n=>readFileSync(new URL('../../prompts/'+n+'.v1.md',import.meta.url),'utf8'));
export const abstractVersion={name:'abstract_exclusion',version:1,digests:prompts.map(s=>createHash('sha256').update(s).digest('hex'))};
const alias={systematic:'synthesis',meta:'synthesis',reviews:'synthesis',animals:'laboratory'};
export function screeningClauses(rules,scopes,tags){
 const items=[];
 for(const r of rules){
   const s=scopes[r.id],tag=criterionLabel(r,tags);
   if(!s||!tag||s.population!=='study'||s.arm!=='all'||r.mode!=='hybrid'||!r.required||r.stage!=='abstract')continue;
   let reasons={},values={};
   if(roleEnabled(r,s)&&s.subject===triageScope){
     reasons=labelOptions(r,tags);
   }else if(r.type==='exclude'){
     const literal=independentExclusion(r);
     const candidates=literal&&s.measure==='concept'&&s.subject===r.value?[r.value]:
       r.field==='design'&&s.measure==='category'&&s.subject==='design'&&r.op==='in_set'?r.value:[];
     if(/except|unless|only if|excluding|simultaneously|同时|除外|例外|但|仅当|除非|不包括/i.test(r.quote))continue;
     for(const value of candidates){
       const kind=exclusionKind(value),key=alias[kind]??kind;
       if(!r.quote.includes(value)||!['synthesis','retrospective','observational','case','laboratory'].includes(key))continue;
       if(literal&&tags.find(t=>t.reasonCode===r.reasonCode)?.initialLabels?.some(x=>x.key===literal&&!x.enabled))continue;
       if(reasons[key])continue;
       reasons[key]=value;values[key]=value;
     }
   }else if(r.type==='include'&&r.field==='concept'&&r.op==='contains_concept'&&s.subject==='index_condition'&&
     s.measure==='concept'&&r.quote===r.value&&labelOptions(r,tags).off_topic){
     reasons={off_topic:labelOptions(r,tags).off_topic};
   }
   if(Object.keys(reasons).length)items.push({r,values,payload:{rule:items.length+1,type:r.type,text:r.quote,label:tag.label,reasons}});
 }
 const context=rules.filter(r=>!items.some(i=>i.r.id===r.id)).map(r=>({type:r.type,text:r.quote}));
 if(context.length&&items.length)items[0].context=context;
 return items;
}
export function abstractRequest(record,items,round){
 const lines=[{index:0,start:0,field:'title',text:record.title},
 ...sentences(record.abstract??'').map(p=>({...p,field:'abstract'}))];
 const data={id:record.id,rules:items.map(i=>i.payload),lines:lines.map(x=>[x.index,x.text])};
 if(items[0]?.context)data.context=items[0].context;
 const messages=[{role:'system',content:prompts[round]},{role:'user',content:JSON.stringify(data)}];
 const issue=x=>{
  if(!x||Array.isArray(x)||Object.keys(x).sort().join()!=='id,line,quote,reason,rule,target')return 'screen_shape';
  if(x.id!==record.id)return 'screen_record';
  if(!Number.isSafeInteger(x.rule)||x.rule<0||x.rule>items.length||typeof x.reason!=='string')return 'screen_rule';
  if(!Number.isSafeInteger(x.line)||x.line<0||!lines[x.line])return 'screen_line';
  if(![x.quote,x.target].every(v=>typeof v==='string'&&v.length<=150))return 'screen_text';
  if(!x.rule)return x.reason==='none'&&!x.line&&!x.quote&&!x.target?null:'screen_empty';
  if(!Object.hasOwn(items[x.rule-1].payload.reasons,x.reason)||!x.quote.trim()||!x.target.trim())return 'screen_reason';
 };
 function validate(x){validate.issue=issue(x);return !validate.issue;}
 validate.requestHash=createHash('sha256').update(JSON.stringify(messages)).digest('hex');
 return {lines,messages,validate};
}

