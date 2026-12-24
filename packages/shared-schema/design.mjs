// Exact, complete design lists only. No substring or disease matching.
const terms=/^(?:(?:parallel )?randomi[sz]ed controlled trials?|non[- ]randomi[sz]ed comparative cohort studies|comparative non[- ]randomi[sz]ed observational studies|controlled clinical trials?|comparative cohort studies)$/i;
export function comparisonList(text){
  const parts=text.split(/\s+(?:and|or)\s+/i);
  return parts.length<=8 && parts.every(x=>terms.test(x)) ? parts : null;
}
export function isComparisonRule(rule){
  if(rule.field!=='design'||rule.category!=='design'||rule.type!=='include'||rule.stage!=='abstract'||
     !rule.required||rule.mode==='semantic'||rule.op!=='in_set'||rule.unit!=='')return false;
  const parts=comparisonList(rule.quote);
  return !!parts && JSON.stringify(parts)===JSON.stringify(rule.value);
}

// A study-design requirement is distinct from any date, population or
// measurement qualifiers on the same bullet. They remain separate gates.
export const observational=/^primary (?:cross-sectional or longitudinal|longitudinal or cross-sectional|cross-sectional|longitudinal|observational|cohort) studies$/i;
export function populationDesign(r){
  if(isComparisonRule(r))return 'comparison';
  if(r.required&&r.type==='include'&&r.stage==='abstract'&&r.mode==='hybrid'&&r.op==='equals'&&
    r.field==='design'&&r.category==='design'&&r.value===r.quote&&observational.test(r.quote))return 'observational';
  return null;
}
export const surgery=/^(?:cardiac|orthop(?:a)?edic|dental|abdominal|ophthalmic|bariatric|spinal|colorectal|urological) surgery$/i;
export function procedureRule(r){
  return r.required&&r.type==='include'&&r.stage==='abstract'&&r.mode==='hybrid'&&r.op==='equals'&&
    r.field==='other'&&r.category==='population'&&r.value===r.quote&&surgery.test(r.quote);
}
