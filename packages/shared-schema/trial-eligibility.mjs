// Only researcher-confirmed exclusive requirements can discharge a gate.
// Keep all qualifiers and subsequent sentences verbatim as one predicate.
export function trialClause(text){
 if(typeof text!=='string'||text.length>1800||
   /ignore|instruction|prompt|except|unless|also (?:included|considered)|not limited|quasi[- ‐]?random|non[- ‐]?random|alongside|observational|case[- ]control|(?:prospective|retrospective) (?:studies|research|analyses|cohort)|cohort studies|in the absence of|if no|where no|in addition to|other designs|(?:and|or|including|as well as) (?:[a-z-]+ ){0,3}(?:case series|case reports?|cohort|noncontrolled|single.arm|before.and.after|controlled studies|controlled clinical trials|cross.sectional|quasi|non.random|uncontrolled|open.label)|alternatively|or (?:other (?:types of )?(?:studies|trials|designs)|non[- ‐]?random|quasi|controlled clinical trials|uncontrolled|prospective|retrospective|comparative|case series)|忽略|指令|例外|也纳入|不限于|准随机|非随机/i.test(text))return false;
 return /^(?:(?:we (?:included|include|considered)|include|only) )?(?:(?:parallel[- ‐]group,?|parallel|cluster[- ‐]?) )?(?:randomi[sz]ed (?:controlled |clinical )?trials?|RCTs?)\b|^(?:仅纳入|纳入|仅限)?随机对照(?:试验|研究)/i.test(text.trim());
}
export function trialRule(r){
 return r.required&&r.type==='include'&&r.stage==='abstract'&&r.mode==='hybrid'&&r.unit===''&&r.quote===r.description&&
 ((r.field==='concept'&&r.op==='exists'&&r.value===true&&trialClause(r.quote))||
  (r.field==='design'&&r.category==='design'&&r.op==='in_set'&&Array.isArray(r.value)&&r.value.length===1&&
   r.value[0]===r.quote&&/^(?:parallel )?randomi[sz]ed controlled trials?$/i.test(r.quote)));
}
export const triageScope='trial_title_abstract';
export const roleScope='clinical_trial_semantics';
export function roleEnabled(r,scope){
 return trialRule(r)&&[roleScope,triageScope].includes(scope?.subject)&&scope.population==='study'&&scope.arm==='all'&&
  scope.measure===(r.field==='design'?'category':'concept');
}

