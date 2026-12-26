import * as triage from '../../packages/moonbit-core/triage.generated.mjs';
import { services } from './triage-services.mjs';
export const conditionProof = triage.conditionProof.bind(null, services);
export const initialProof = triage.initialProof.bind(null, services);
export const verifyProposedTopic = triage.verifyProposedTopic.bind(null, services);
