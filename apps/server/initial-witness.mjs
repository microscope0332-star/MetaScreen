import * as triage from '../../packages/moonbit-core/triage.generated.mjs';
import { services } from './triage-services.mjs';
export const verifyDomain = triage.verifyDomain.bind(null, services);
export const eligibleOutcome = triage.eligibleOutcome();
export const warning = triage.warning();
export const borrowed = triage.borrowed();
