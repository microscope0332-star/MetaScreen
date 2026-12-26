import * as triage from '../../packages/moonbit-core/triage.generated.mjs';
import { services } from './triage-services.mjs';
export const comparisonProof = triage.comparisonProof.bind(null, services);
