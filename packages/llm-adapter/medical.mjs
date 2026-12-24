import {criterionLabel} from '../shared-schema/screening-tags.mjs';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {medicalFactsIssue} from '@metascreen/shared-schema';

const sha=s=>createHash('sha256').update(s).digest('hex');
const templates=['fact_extraction','semantic_matching','evidence_extraction','ambiguity_resolution'].map(name=>{
  const version=name==='fact_extraction'?6:name==='semantic_matching'?3:4;
  const text=readFileSync(new URL('../../prompts/'+name+'.v'+version+'.md',import.meta.url),'utf8');
  return {name,version,sha256:sha(text),text};
});
const system=templates.map(x=>x.text).join('\n');
export const promptVersion={templates:templates.map(({text,...rest})=>rest),systemSha256:sha(system)};

function exact(x,keys) {
  return x && typeof x==='object' && !Array.isArray(x) &&
    Object.keys(x).length===keys.length && keys.every(k=>Object.hasOwn(x,k));
}

// Each non-assertion has its own closed shape. Never discard an illegal value,
// quote, scope or model-supplied decision to make a response validate.
// The scope reference is a foreign key into this exact request, never a
// default for an absent or unknown scope. No model-produced evidence is repaired.
export function decodeFacts(data,id,expected,bindings=new Map()) {
  const reject=issue=>({issue});
  const groups=['missing','uncertain','conflicting','assertions'];
  if(data&&groups.some(k=>Object.hasOwn(data,k))){
    if(!exact(data,['record_id',...groups])||groups.some(k=>!Array.isArray(data[k]))||
        groups.reduce((n,k)=>n+data[k].length,0)>512)return reject('envelope');
    if(data.record_id!==id)return reject('record_id');
    const results=[],seen=new Map();
    for(const group of groups)for(const item of data[group]){
      const criterion_id=group==='missing'?item:item?.id;
      if(!expected.has(criterion_id))return reject('criterion_id');
      if(seen.has(criterion_id)&&(group!=='assertions'||seen.get(criterion_id)!==group))
        return reject('incompatible_groups');
      seen.set(criterion_id,group);
      if(group==='missing'){
        results.push({criterion_id,status:'NOT_REPORTED'});
      }else if(group==='assertions'){
        if(!exact(item,['id','status','value','unit','scope_id','evidence'])||
           !['REPORTED','EXPLICITLY_NEGATED'].includes(item.status))return reject('assertion_shape');
        const binding=bindings.get(criterion_id);
        if(!binding?.scope||!binding.scope_id||item.scope_id!==binding.scope_id)return reject('scope_id');
        results.push({criterion_id,status:item.status,scope:binding.scope,value:item.value,unit:item.unit,evidence:item.evidence});
      }else{
        if(!exact(item,['id','reason','evidence']))return reject('uncertainty_shape');
        results.push({criterion_id,status:group==='uncertain'?'UNCERTAIN':'CONFLICTING',
          reason:item.reason,evidence:item.evidence});
      }
    }
    data={record_id:id,results};
  }
  let value=data;
  if (data && typeof data==='object' && Object.hasOwn(data,'results')) {
    if(!exact(data,['record_id','results']) || !Array.isArray(data.results) ||
       !data.results.length || data.results.length>512) return reject('envelope');
    if(data.record_id!==id)return reject('record_id');
    const facts=[];
    for(const row of data.results){
      const criterion=row?.criterion_id,status=row?.status;
      if(!expected.has(criterion))return reject('criterion_id');
      const keys=['criterion_id','status'];
      const asserted=['REPORTED','EXPLICITLY_NEGATED'].includes(status);
      const absent=status==='NOT_REPORTED';
      if(asserted)keys.push('value','unit','scope','evidence');
      else if(!absent)keys.push('reason','evidence');
      if(!exact(row,keys))return reject('status_fields');
      if(asserted && !exact(row.scope,['measure','subject','population','arm']))return reject('scope_fields');
      // Non-assertions cannot attest to any scope. Keep them explicitly unbound.
      const scope=asserted?row.scope:{measure:'unbound',subject:'unbound',population:'unbound',arm:'unbound'};
      facts.push({record_id:id,fact_id:'fact_'+facts.length,criterion_id:criterion,field:expected.get(criterion),
        measure:scope.measure,subject:scope.subject,population_scope:scope.population,group_scope:scope.arm,
        assertion_status:status,extracted_value:asserted?row.value:null,unit:asserted?row.unit:'',
        evidence:absent?[]:row.evidence,uncertainty_reason:asserted||absent?'':row.reason});
    }
    value={facts};
  }
  // The original strict contract also validates cached and historical responses.
  const issue=medicalFactsIssue(value);
  if(issue)return reject(issue);
  const covered=new Set();
  for(const f of value.facts){
    if(f.record_id!==id)return reject('record_id');
    if(!expected.has(f.criterion_id))return reject('criterion_id');
    if(expected.get(f.criterion_id)!==f.field)return reject('field');
    covered.add(f.criterion_id);
  }
  return covered.size===expected.size?{value}:reject('coverage');
}

export async function extractMedicalFacts(adapter,record,rules,scopes,tags=[]) {
  const {id,title,abstract,keywords,meshTerms=[],language,publicationTypes,year,abstractSections}=record;
  const criteria=rules.map(({id,field,description,category,op,value,unit,quote},i)=>({
    criterion_id:id,type:rules[i].type,reason_tag:criterionLabel(rules[i],tags),field,category,op,value,unit,
    ...(description!==value?{description}:{}),...(quote!==value&&quote!==description?{quote}:{}),
    scope_id:Object.hasOwn(scopes,id)?'S'+(i+1):null,scope:Object.hasOwn(scopes,id)?scopes[id]:null
  }));
  const content=JSON.stringify({record:{record_id:id,title,abstract,abstractSections,keywords,meshTerms,
    language,publicationTypes,year},criteria});
  const expected=new Map(rules.map(r=>[r.id,r.field]));
  const bindings=new Map(criteria.map(c=>[c.criterion_id,c]));
  const validate=data=>{
    validate.issue=decodeFacts(data,id,expected,bindings).issue;
    return !validate.issue;
  };
  const messages=[{role:'system',content:system},{role:'user',content}];
  const result=await adapter.request(messages,validate);
  if(result.error)return result;
  const decoded=decodeFacts(result.value,id,expected,bindings);
  if(decoded.issue)return {error:'schema',events:result.events};
  return {...result,value:decoded.value};
}
