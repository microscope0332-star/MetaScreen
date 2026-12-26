import * as triage from '../../packages/moonbit-core/triage.generated.mjs';
import { services } from './triage-services.mjs';
export const synthesisProof = triage.synthesisProof.bind(null, services);
