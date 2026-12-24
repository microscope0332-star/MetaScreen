import {screeningSchemas} from './screening-v1.mjs';

const uuid={type:'string',format:'uuid'};
const integer=(minimum,maximum)=>({type:'integer',minimum,maximum});
const budget=integer(0,1_000_000_000_000);
const budgets={callBudget:budget,tokenBudget:budget};
const object=(properties,required=Object.keys(properties))=>({type:'object',additionalProperties:false,required,properties});
const bounded=maxLength=>({type:'string',minLength:1,maxLength,pattern:'\\S'});
const config={
  requestId:uuid,documentId:uuid,version:integer(1,Number.MAX_SAFE_INTEGER),
  confirmedScopes:{const:true},scopes:screeningSchemas.Scopes,allowModel:{type:'boolean'},
  trustedFields:{type:'array',uniqueItems:true,items:{enum:['publicationType','language']},maxItems:2},
  concurrency:integer(1,32),timeoutMs:integer(1,180000),maxRetries:integer(0,8),
  requestsPerSecond:integer(1,1000),...budgets
};
export const batchSchemas={
  create:object({...config,modelDirect:{type:'boolean'},allStudyMinimum:{type:'boolean'},initial:{type:'boolean'},exclusionOnly:{type:'boolean'},cache:{enum:['use','reevaluate','refresh'],default:'use'},
    allActive:{const:true},recordIds:{type:'array',minItems:1,maxItems:100000,items:uuid},batchId:uuid},Object.keys(config)),
  budget:object(budgets,[]),
  review:object({truth:{enum:['TRUE','FALSE','UNKNOWN']},reason:bounded(2000),reviewer:bounded(160),
    previousReviewId:{anyOf:[uuid,{type:'null'}]}})
};
