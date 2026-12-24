// JSON Schema for the Phase 02 payload. The original v1 contracts remain available.
import Ajv from 'ajv';
import options from './criteria-options.json' with {type:'json'};
export const {fields,operators,categories}=options;
const str={type:'string',minLength:1,maxLength:60000};
const id={type:'string',pattern:'^[A-Za-z][A-Za-z0-9_-]{0,63}$'};
const integer={type:'integer',minimum:0};
const obj=properties=>({type:'object',properties,required:Object.keys(properties),additionalProperties:false});
const list=(items,maxItems=1500)=>({type:'array',items,maxItems});
const choice=(...values)=>({enum:values});
const value={anyOf:[str,{type:'number'},{type:'boolean'},{type:'array',minItems:1,maxItems:100,items:{anyOf:[str,{type:'number'}]}}]};
const rule=obj({id,p:integer,quote:str,description:str,category:choice(...categories),type:choice('include','exclude','context'),
  stage:choice('abstract','fulltext','cross_record','extraction'),mode:choice('deterministic','hybrid','semantic'),required:{type:'boolean'},
  field:choice(...fields),op:choice(...operators),value,unit:{type:'string',maxLength:100},en:str,reasonCode:id,
  unknownPolicy:{const:'review'},ambiguityFlags:list(id)});
const node={$ref:'#/$defs/node'};
const question=obj({id,p:integer,text:str,answer:{type:'string',maxLength:2000}});
// Older revisions predate triage. Newly reviewed versions record how each check was handled.
question.properties.review=obj({kind:choice('decision','linked','case_review','note'),decisionId:id,summary:str});
const tag=obj({reasonCode:id,labelZh:str,labelEn:str,description:str,relatedCriterionIds:{...list(id),minItems:1},sourceText:str,
  priority:{type:'integer',minimum:1,maximum:9999},origin:choice('explicit','inferred'),status:choice('suggested','enabled','disabled')});
// Optional per-criterion settings. Existing locked tags remain readable.
tag.properties.initialLabels=list(obj({key:id,label:{type:'string',minLength:1,maxLength:160},enabled:{type:'boolean'}}),32);
export const schema={
  ...obj({schemaVersion:{const:2},framework:str,method:str,rules:list(rule),tree:{anyOf:[node,{type:'null'}]},questions:list(question),tags:list(tag)}),
  $defs:{node:{oneOf:[obj({atom:id}),obj({op:choice('AND','OR'),children:{...list(node),minItems:2}}),obj({op:{const:'NOT'},child:node})]}}
};
const reviewCard=obj({kind:choice('decision','case','note'),ids:{...list(id),minItems:1,uniqueItems:true},title:str,example:{type:'string',maxLength:2000},choices:{...list(str,8),uniqueItems:true},sources:list(integer)});
schema.properties.reviewCards=list(reviewCard);
export const validReviewCard=new Ajv().compile(reviewCard);
export const validIR=new Ajv().compile(schema);
export const validRule=new Ajv().compile(rule);
