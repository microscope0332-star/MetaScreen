import * as triage from '../../packages/moonbit-core/triage.generated.mjs';
import { services } from './triage-services.mjs';
export const observations = triage.observations.bind(null, services);
export const sameScope = triage.sameScope;
