export { direction, autoTree, structuredDraft, reconcile, answerDecision } from '../moonbit-core/triage.generated.mjs';
import * as engine from '../moonbit-core/triage.generated.mjs';
export const legacyConflict = engine.get_legacyConflict();
export const legacyChoices = engine.get_legacyChoices();
export const grouping = engine.get_grouping();
export const groupingChoices = engine.get_groupingChoices();
