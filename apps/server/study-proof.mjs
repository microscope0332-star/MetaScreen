import * as triage from '../../packages/moonbit-core/triage.generated.mjs';
import { services } from './triage-services.mjs';
export const studyProof = triage.studyProof.bind(null, services);
