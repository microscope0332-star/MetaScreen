export { tagFor, treeError } from '../moonbit-core/triage.generated.mjs';
import {createHash} from 'node:crypto';
import {validIR,validRule} from '../shared-schema/criteria-ir-v2.mjs';
import * as engine from '../moonbit-core/triage.generated.mjs';

// Keep the persisted IDs and the schema validators identical across upgrades.
const services = Object.freeze({
  digest: value => createHash('sha256').update(value).digest('hex').slice(0,16),
  validIR, validRule
});
export const question = engine.question.bind(null,services);
export const annotate = engine.annotate.bind(null,services);
export const draft = engine.draft.bind(null,services);
export const recoverLegacyDraft = engine.recoverLegacyDraft.bind(null,services);
export const reviewDraft = engine.reviewDraft.bind(null,services);
