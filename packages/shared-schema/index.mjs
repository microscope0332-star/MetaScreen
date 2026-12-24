import Ajv from 'ajv';
import addFormats from 'ajv-formats';
import contracts from './v1.json' with {type:'json'};

const ajv = new Ajv({allErrors:true});
addFormats(ajv);
ajv.addSchema(contracts);

export function validate(name, value) {
  const check = ajv.getSchema(contracts.$id + '#/$defs/' + name);
  if (!check) throw new Error('unknown_contract');
  if (!check(value)) return false;
  if (name === 'EvidenceSpan') return value.end - value.start === value.quote.length;
  if (name === 'CriteriaIR') {
    const keys = new Set(value.atoms.map(atom => atom.key));
    function resolved(node) {
      if ('atom' in node) return keys.has(node.atom);
      if ('child' in node) return resolved(node.child);
      return node.children.every(resolved);
    }
    return keys.size === value.atoms.length && resolved(value.expression);
  }
  return true;
}

export {schema as criteriaSchemaV2,validIR as validateCriteriaV2} from './criteria-ir-v2.mjs';
export {screeningSchemas,screeningValidators} from './screening-v1.mjs';
export {batchSchemas} from './batch-v1.mjs';
export {medicalFactsSchema,validateMedicalFacts,medicalFactsIssue} from './medical-facts.mjs';
