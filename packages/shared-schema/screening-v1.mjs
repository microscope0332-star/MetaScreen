import Ajv from 'ajv';
import {fields} from './criteria-ir-v2.mjs';

const id = {type: 'string', pattern: '^[A-Za-z][A-Za-z0-9_-]{0,63}$'};
const ref = {type: 'string', minLength: 1, maxLength: 128};
const uuid = {type: 'string', pattern: '^[0-9a-fA-F]{8}-(?:[0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$'};
const text = maxLength => ({type: 'string', minLength: 1, maxLength});
const integer = (minimum, maximum) => ({type: 'integer', minimum, maximum});
const array = (items, maxItems) => ({type: 'array', items, maxItems});
const unique = (items, maxItems) => ({...array(items, maxItems), uniqueItems: true});
const object = (properties, optional = []) => ({
  type: 'object', properties, required: Object.keys(properties).filter(x => !optional.includes(x)),
  additionalProperties: false
});
const oneOf = (...values) => ({enum: values});
const field = oneOf(...fields);
const sourceField = oneOf('title', 'abstract', 'fulltext', 'publicationType', 'language');
const stage = oneOf('abstract','fulltext');
const truth = oneOf('TRUE','FALSE','UNKNOWN');
const nullable = schema => ({anyOf: [schema, {type:'null'}]});
const version = {const: 1};

const scope = object({measure: id, subject: ref, population: ref, arm: ref});
const value = {anyOf: [
  {type:'null'}, {type:'boolean'}, text(300), {type:'number'},
  {minItems: 2, ...array({type:'number'}, 2)}
]};
const issue = object({code: id, path: text(2000)});
const compiled = object({
  schemaVersion:version, criteriaVersionId:uuid, criteriaVersion:integer(1, Number.MAX_SAFE_INTEGER),
  engineVersion:ref, criteriaDigest:{type:'string', pattern:'^[a-f0-9]{64}$'}
});
const fact = object({
  criterionId:id, field, scope, status:oneOf('reported','negated','unreported','conflict','unparseable'),
  value, unit:{type:'string', maxLength:100},
  origin:oneOf('verified','metadata','candidate'), role:oneOf('study','background','keyword'),
  evidenceIds:unique(ref,16)
});
const span = object({
  id:ref, recordId:ref, criterionId:id, field:sourceField,
  start:integer(0,1000000), end:integer(1,1000000), quote:text(4000), reasonCode:id
}, ['reasonCode']);
const sources = object({
  title:text(1000000), abstract:text(1000000), fulltext:text(1000000),
  publicationType:text(300), language:text(300)
}, ['title','abstract','fulltext','publicationType','language']);
const match = object({start:integer(0,1000000), end:integer(1,1000000),
  original:text(8000), normalized:text(8000), method:oneOf('exact','normalized'),
  offsetEncoding:{const:'UTF-16'}});
const citation = object({span, match:nullable(match)});
const evaluation = object({criterionId:id, truth, reason:id, evidenceIds:unique(ref,2048)});
const reason = object({criterionId:id, reasonCode:nullable(id), evidenceIds:unique(ref,2048)});
const decision = object({
  ...compiled.properties, recordId:ref, stage, truth, status:oneOf('KEEP','EXCLUDE_SUGGESTED','REVIEW_REQUIRED'),
  primaryReason:nullable(reason), secondaryReasons:array(reason,511),
  evaluations:array(evaluation,512), crossRecord:unique(id,512), reviewReasons:array(ref,1025),
  facts:array(fact,2048), evidence:array(citation,2048), evidenceErrors:array(issue,40000)
});

export const screeningSchemas = {
  CriteriaVersion:object({
    id:uuid, version:integer(1, Number.MAX_SAFE_INTEGER), status:{const:'locked'},
    createdAt:text(100), ir:{type:'object'}
  }, ['createdAt']),
  Scopes:{type:'object', maxProperties:512, propertyNames:id, additionalProperties:scope},
  CompileResult:compiled,
  EvaluationInput:object({schemaVersion:version, record:object({id:ref,sources}), stage,
    facts:array(fact,2048), evidence:array(span,2048)}),
  CriterionEvaluation:evaluation,
  EvidenceValidation:object({valid:{type:'boolean'}, evidence:array(citation,2048), errors:array(issue,40000)}),
  ScreeningDecision:decision,
  ValidationError:issue
};

const ajv = new Ajv();
export const screeningValidators = Object.fromEntries(
  Object.entries(screeningSchemas).map(([name, schema])=>[name,ajv.compile(schema)])
);
