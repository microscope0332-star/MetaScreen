import {criterionLabel,labelOptions} from '../shared-schema/screening-tags.mjs';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
const system=readFileSync(new URL('../../prompts/study_roles.v5.md',import.meta.url),'utf8');
export const roleVersion={name:'study_roles',version:5,systemSha256:createHash('sha256').update(system).digest('hex')};
const choices=['randomized','observational','synthesis','case','qualitative','laboratory','diagnostic','single_arm','protocol','unknown'];
export function sentences(a){
 const out=[];
 // Indices refer to the original, not normalized or regenerated text.
 for(const m of a.matchAll(/\S[\s\S]*?(?:[.!?。](?=\s|$)|$)/gu))
   out.push({start:m.index,text:m[0],index:out.length+1});
 return out;
}
export function roleRequest(record,rule,tags){
 if(!rule?.quote||!rule.required||rule.stage!=='abstract')throw Error('missing_criterion');
 const reasonLabels=labelOptions(rule,tags);
 const criterion={id:rule.id,type:rule.type,quote:rule.quote,tag:criterionLabel(rule,tags)};
 const units=sentences(record.abstract??'');
 const messages=[{role:'system',content:system},{role:'user',content:JSON.stringify({
   criterion,reason_labels:reasonLabels,record_id:record.id,title:record.title,sentences:units.map(x=>[x.index,x.text])})}];
 function issue(x){
   if(!x||typeof x!=='object'||Array.isArray(x)||Object.keys(x).sort().join()!=='design,intervention,methods,population,reason,record_id,results')return 'role_shape';
   if(x.record_id!==record.id)return 'role_record';
   if(typeof x.reason!=='string'||x.reason!=='none'&&!Object.hasOwn(reasonLabels,x.reason))return 'role_reason';
   if(!choices.includes(x.design))return 'role_design';
   if(![x.methods,x.results,x.population,x.intervention].every(n=>Number.isSafeInteger(n)&&n>=0&&n<=units.length))return 'role_reference';
 }
 function validate(x){validate.issue=issue(x);return !validate.issue;}
 return {units,messages,validate};
}

