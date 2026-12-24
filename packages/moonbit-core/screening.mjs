import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
import {validIR} from '../shared-schema/criteria-ir-v2.mjs';
import {screeningValidators} from '../shared-schema/screening-v1.mjs';
import {inspectEvidence} from './evidence.mjs';

const require = createRequire(import.meta.url);
const programs = new WeakMap();

export class ScreeningValidationError extends Error {
  constructor(errors) {
    super(errors.map(({code,path}) => code + ' at ' + path).join(', '));
    this.name = 'ScreeningValidationError';
    this.errors = errors;
  }
}

function reject(code, path) {
  throw new ScreeningValidationError([{code,path}]);
}

function ensure(validator, value, path = '') {
  if (!validator(value)) {
    throw new ScreeningValidationError(validator.errors.map(e => ({
      code:'schema_' + e.keyword, path: (path + e.instancePath || '$').slice(0,2000)
    })));
  }
}

// Bound traversals before recursive JSON Schema validation or serialization.
function preflight(value) {
  const ancestors = new Set();
  let size = 0;
  function visit(node, depth) {
    if (depth > 42 || (size += 4) > 3500000) reject('payload_limit','$');
    if (typeof node === 'string') {
      size += node.length;
      if (size > 3500000) reject('payload_limit','$');
    } else if (node !== null && typeof node === 'object') {
      if (ancestors.has(node)) reject('recursive_input','$');
      const plain = Object.getPrototypeOf(node);
      if (!Array.isArray(node) && plain !== Object.prototype && plain !== null) reject('invalid_json_value','$');
      ancestors.add(node);
      for (const key in node) {
        if (!Object.hasOwn(node,key)) continue;
        const property = Object.getOwnPropertyDescriptor(node,key);
        if (!Object.hasOwn(property,'value')) reject('invalid_json_value','$');
        size += key.length;
        visit(property.value,depth+1);
      }
      ancestors.delete(node);
    } else if (node !== null && typeof node !== 'boolean' &&
      !(typeof node === 'number' && Number.isFinite(node))) {
      reject('invalid_json_value','$');
    }
  }
  visit(value,0);
}

function canonical(value) {
  if (Array.isArray(value)) return value.map(canonical);
  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(Object.keys(value).sort().map(k => [k,canonical(value[k])]));
  }
  return value;
}

function stageCases(ir) {
  const deferred = new Set(ir.questions.filter(q =>
    q.review?.kind === 'case_review' ||
    q.review?.kind === 'decision' && /^(?:待复核|逐篇复核|逐篇判断|需要全文|REVIEW_REQUIRED)$/iu.test(q.answer.trim())
  ).map(q => q.id));
  for (const q of ir.questions) {
    if (q.review?.kind === 'linked' && deferred.has(q.review.decisionId)) deferred.add(q.id);
  }
  return ir.rules.filter(r => r.ambiguityFlags.some(id => deferred.has(id))).map(r => r.id);
}

export function compileCriteria(version, scopes = {}) {
  preflight({version,scopes});
  ensure(screeningValidators.CriteriaVersion,version);
  ensure(screeningValidators.Scopes,scopes,'/scopes');
  ensure(validIR,version.ir,'/ir');
  const {ir} = structuredClone(version);
  // The caller supplies the verified, immutable Phase 02 version envelope.
  // Scope decisions are external bindings and are included in the fingerprint.
  const core = require('./screening.generated.mjs');
  const prepared = core.prepareScreening(JSON.stringify({ir,scopes,caseReviewIds:stageCases(ir)}));
  const diagnostics = JSON.parse(core.screeningDiagnostics(prepared));
  if (diagnostics.errors.length) throw new ScreeningValidationError(diagnostics.errors);
  const criteriaDigest = createHash('sha256')
    .update(JSON.stringify(canonical({ir,scopes}))).digest('hex');
  const program = Object.freeze({
    schemaVersion:1, criteriaVersionId:version.id, criteriaVersion:version.version,
    criteriaDigest, engineVersion:diagnostics.engineVersion
  });
  ensure(screeningValidators.CompileResult,program);
  programs.set(program,{
    core, prepared, rules:new Map(ir.rules.map(r=>[r.id,r])),
    tags:new Map(ir.tags.map(t=>[t.reasonCode,t]))
  });
  return program;
}

export function validateCriteria(version, scopes = {}) {
  try {
    compileCriteria(version,scopes);
    return {valid:true, errors:[]};
  } catch (error) {
    if (error instanceof ScreeningValidationError) return {valid:false, errors:error.errors};
    throw error;
  }
}

function evaluate(program,input,reviews,initial=false) {
  const context = programs.get(program);
  if (!context) reject('invalid_compiled_handle','$');
  preflight(input);
  ensure(screeningValidators.EvaluationInput,input);
  const checked = inspectEvidence(context,input);
  const hybrid=reviews===undefined?undefined:{
    initial:initial===true&&input.stage==='abstract',reviews,recordId:input.record.id,sources:input.record.sources,evidence:input.evidence
  };
  const bytes = JSON.stringify({facts:checked.facts,stage:input.stage,evidenceInvalid:!checked.valid,hybrid});
  const response = JSON.parse(context.core.runScreening(context.prepared,bytes));
  if (!response.ok) throw new ScreeningValidationError(response.errors);
  checked.errors.push(...response.issues);
  checked.valid=checked.errors.length===0;
  return {context, checked, result:response.decision};
}

export function validateEvidence(program,input) {
  const {checked,result} = evaluate(program,input);
  const errors = [...checked.errors];
  for (const row of result.evaluations) {
    if (row.reason === 'conflicting_facts') errors.push({code:row.reason,path:'criteria/'+row.criterionId});
  }
  const output = {valid:errors.length === 0,evidence:checked.evidence,errors};
  ensure(screeningValidators.EvidenceValidation,output);
  return output;
}

export function evaluateCriterion(program,input,criterionId) {
  const {result,checked} = evaluate(program,input);
  const evaluation = result.evaluations.find(e => e.criterionId === criterionId);
  if (!evaluation) reject('unknown_criterion','$');
  const output = checked.valid ? evaluation : {...evaluation,truth:'UNKNOWN',reason:'evidence_validation_failed'};
  ensure(screeningValidators.CriterionEvaluation,output);
  return output;
}

export function evaluateRecord(program,input,reviews,initial=false) {
  const {checked,result:{reasonCodes,...result}} = evaluate(program,input,reviews,initial);
  const evaluations = new Map(result.evaluations.map(e=>[e.criterionId,e]));
  function reason(criterionId) {
    return {criterionId,reasonCode:Object.hasOwn(reasonCodes,criterionId)?reasonCodes[criterionId]:null,
      evidenceIds:evaluations.get(criterionId).evidenceIds};
  }
  const output = {...result,...program,recordId:input.record.id,stage:input.stage,
    primaryReason:result.primaryReason === undefined ? null : reason(result.primaryReason),
    secondaryReasons:result.secondaryReasons.map(reason),
    facts:structuredClone(input.facts),evidence:checked.evidence,evidenceErrors:checked.errors};
  ensure(screeningValidators.ScreeningDecision,output);
  return output;
}

// Always derive decisions from the compiled program and source facts.
export function generateDecision(program,input) {
  return evaluateRecord(program,input);
}
