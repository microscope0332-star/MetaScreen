import * as triage from '../../packages/moonbit-core/triage.generated.mjs';
import { services } from './triage-services.mjs';
export const trialEvidence = triage.trialEvidence.bind(null, services);
