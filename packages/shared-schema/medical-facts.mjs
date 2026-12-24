import Ajv from 'ajv';
import {fields} from './criteria-ir-v2.mjs';

const obj=properties=>({type:'object',properties,required:Object.keys(properties),additionalProperties:false});
const str=(maxLength=128,minLength=1)=>({type:'string',minLength,maxLength});
const num={type:'number'};
const citation=obj({
  source_field:{enum:['abstract','title','publicationType','language']},
  quote:str(4000), occurrence:{type:'integer',minimum:1,maximum:10000}
});
const fact=obj({
  fact_id:str(),record_id:str(),criterion_id:str(64),field:{enum:fields},
  extracted_value:{anyOf:[str(300),num,{type:'boolean'},{type:'null'},
    {type:'array',items:num,minItems:2,maxItems:2}]},
  unit:str(100,0),population_scope:str(),group_scope:str(),measure:{type:'string',pattern:'^[A-Za-z][A-Za-z0-9_-]{0,63}$'},
  subject:str(),assertion_status:{enum:['REPORTED','EXPLICITLY_NEGATED','NOT_REPORTED','CONFLICTING','UNCERTAIN']},
  evidence:{type:'array',items:citation,maxItems:3},uncertainty_reason:str(500,0)
});
// No provider-supplied authority, labels, confidence thresholds or executable actions.
export const medicalFactsSchema=obj({facts:{type:'array',items:fact,minItems:1,maxItems:512}});
const valid=new Ajv({ownProperties:true}).compile(medicalFactsSchema);

// Stable error codes only. Never include excerpts or provider-supplied identifiers in an audit log.
export function medicalFactsIssue(data) {
  if (!valid(data)) return 'shape';
  const seen=new Set();
  for (const f of data.facts) {
    if (!f.fact_id.trim() || seen.has(f.fact_id)) return 'fact_id';
    seen.add(f.fact_id);
    if (f.field==='count' && f.unit!=='') return 'count_unit';
    if (['REPORTED','EXPLICITLY_NEGATED'].includes(f.assertion_status)) {
      if (!f.evidence.length || f.extracted_value===null) return 'assertion_without_proof';
    } else {
      if (f.extracted_value!==null || f.unit!=='') return 'nonassertion_value';
      if (f.assertion_status==='NOT_REPORTED' && f.evidence.length) return 'absence_with_citation';
      if (f.assertion_status!=='NOT_REPORTED' && !f.uncertainty_reason.trim()) return 'missing_uncertainty';
    }
  }
  return null;
}
export function validateMedicalFacts(data) {
  return medicalFactsIssue(data)===null;
}
