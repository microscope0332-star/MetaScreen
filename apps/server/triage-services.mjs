// The proof engine receives the same segmentation and protocol services as the
// model adapter. In particular, citation IDs refer to the exact same sentences.
import {assembleAbstract} from '@metascreen/literature-parser';
import {sentences} from '../../packages/llm-adapter/study-roles.mjs';
import {sourceLines} from '../../packages/llm-adapter/panel-screen.mjs';
import {isComparisonRule,populationDesign,procedureRule} from '../../packages/shared-schema/design.mjs';
import {independentExclusion,exclusionKind} from '../../packages/shared-schema/exclusions.mjs';
import {roleEnabled,triageScope} from '../../packages/shared-schema/trial-eligibility.mjs';
import {initialPanel} from './initial-panel.mjs';

export const services = Object.freeze({
  assembleAbstract, sentences, sourceLines, initialPanel, isComparisonRule,
  populationDesign, procedureRule, independentExclusion, exclusionKind, roleEnabled, triageScope
});
