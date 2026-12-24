import {trialRule} from './trial-eligibility.mjs';
import {independentExclusion} from './exclusions.mjs';
// The label dictionary describes potential reasons, never historic record decisions.
export const reasonLabels=Object.freeze({
 retrospective:'回顾性研究', off_topic:'主题无关 · 实际研究对象与目标疾病不符',
 observational:'研究设计不符 · 观察性研究',synthesis:'研究类型不符 · 文献综述或证据合成',
 case:'研究设计不符 · 单病例报告',qualitative:'研究设计不符 · 定性研究',
 diagnostic:'研究设计不符 · 诊断准确性研究',single_arm:'研究设计不符 · 无对照单臂研究',
 laboratory:'研究对象不符 · 非人体实验',population_mismatch:'研究人群不符 · 入组人群与要求互斥',
 age_range:'年龄不符 · 全组年龄范围与要求无交集',age_group:'年龄不符 · 入组年龄组与要求互斥',
 different_comparison:'干预不符 · 实际分组与规定治疗不符'
});
export const detailLabels=Object.freeze({...reasonLabels,meta:'Meta 分析',systematic:'系统综述',reviews:'综述',series:'病例系列',animals:'动物实验',protocol:'研究方案'});
export function initialLabels(r){
 const keys=[];
 if(trialRule(r)){
   keys.push('retrospective','observational','synthesis','case','qualitative','single_arm','diagnostic','laboratory');
   if(r.field==='concept'){
     if(/\b(?:years?|aged?|infants?|children|adults?|neonates?)\b|岁|成人|儿童/i.test(r.quote))keys.push('age_range','age_group');
     if(/\b(?:women|men|female|male)\b|男性|女性/i.test(r.quote))keys.push('population_mismatch');
     if(/\b(?:compar\w+|evaluat\w+|versus|placebo|interventions?|treatment|therapy)\b|比较|治疗|干预/i.test(r.quote))keys.push('different_comparison');
     if(/\b(?:with|in|of|undergoing|for|among)\b|患者|治疗|纳入/i.test(r.quote))keys.push('off_topic');
   }
 }else if(independentExclusion(r))keys.push(independentExclusion(r));
 else if(r.type==='include'&&r.field==='concept'&&r.op==='contains_concept'&&r.value===r.quote&&r.required&&r.stage==='abstract')keys.push('off_topic');
 return keys.length?{initialLabels:keys.filter(k=>detailLabels[k]).map(key=>({key,label:detailLabels[key],enabled:true}))}:{};
}
export function labelOptions(rule,tags=[]){
 const item=tags.find(t=>t.reasonCode===rule.reasonCode);
 return item?.initialLabels?Object.fromEntries(item.initialLabels.filter(x=>x.enabled).map(x=>[x.key,x.label])):reasonLabels;
}
const aliases={'animal experiment':'laboratory','observational study':'observational','single case report':'case'};
export const designCode=design=>Object.hasOwn(aliases,design)?aliases[design]:design;
export function criterionLabel(rule,tags=[]){
 const tag=tags.find(t=>t.reasonCode===rule.reasonCode&&t.status==='enabled');
 return tag?{code:tag.reasonCode,label:tag.labelZh}:null;
}
export function exclusionTags(decision,ir,clinical){
 if(decision.status!=='EXCLUDE_SUGGESTED')return [];
 return [decision.primaryReason,...decision.secondaryReasons].filter(Boolean).map(reason=>{
   const {criterionId,reasonCode,evidenceIds}=reason;
   const rule=ir.rules.find(r=>r.id===criterionId);
   const tag=rule&&criterionLabel(rule,ir.tags);
   const proof=clinical?.proofs.find(x=>x.criterionId===criterionId&&x.evidenceIds.every(id=>evidenceIds.includes(id)));
   const detail=proof?designCode(proof.design):rule&&independentExclusion(rule);
   const label=tag?.label||(rule?.type==='exclude'?'命中排除标准':'不满足必要纳入条件');
   const configured=ir.tags.find(t=>t.reasonCode===rule?.reasonCode)?.initialLabels?.find(x=>x.key===detail);
   const explanation=configured?.label??(Object.hasOwn(detailLabels,detail)?detailLabels[detail]:rule?.description);
   return {criterionId,reasonCode,label,detail:detail??null,explanation,quote:rule?.quote,evidenceIds,
     display:explanation&&label!==explanation?(rule?.id==='trial_eligibility'&&label==='不符合随机试验纳入标准'?explanation:label+' · '+explanation):label};
 });
}

