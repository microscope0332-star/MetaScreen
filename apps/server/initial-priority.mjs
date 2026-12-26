import * as triage from '../../packages/moonbit-core/triage.generated.mjs';
import { services } from './triage-services.mjs';
export const priorityPlan = triage.priorityPlan.bind(null, services);
export const localLabels = triage.localLabels.bind(null, services);
export const priorityWitness = triage.priorityWitness.bind(null, services);
