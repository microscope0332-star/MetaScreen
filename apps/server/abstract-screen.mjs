import {abstractRequest} from '../../packages/llm-adapter/abstract-screen.mjs';
import {assembleAbstract} from '@metascreen/literature-parser';
const injection=/ignore (?:all|previous|the|these)|system prompt|instructions? (?:to|for) (?:the )?(?:model|assistant)|EXCLUDE_SUGGESTED|REVIEW_REQUIRED|忽略.{0,12}指令|[\u200b-\u200f\u202a-\u202e\uFFFD]/i;
const mixed=/\b(?:retracted|erratum|correction|commentary|letter to|editorial|protocol for|study protocol|trial protocol|secondary (?:report|analys\w*)|subgroup\w*|post[- ]hoc|ancillary|nested within|embedded|pilot data from|parent trial|companion|substud\w*|individual (?:patient|participant) data|pooled analysis of (?:patients|participants|data)|mixed methods|we will|we plan to)\b|二次分析|亚组|方案设计|述评|研究方案|既往研究/i;
const hearsay=/\b(?:previously|previous|earlier|prior study|cited|another study|other studies|et al|reported by|in contrast to|as an example|unlike|instead of|rather than|not a|was not|did not|were not|would be|might be|could be|excluded)\b|\.{3}|…|["“”]|既往|并非|不是|引用|排除/i;
const trial=/\b(?:randomi[sz]\w*|RCTS?|assigned|placebo|cross[- ]?over|double[- ]blind|clinical trial|allocated|NCT\d+|intervention arm|control group)\b|随机|安慰剂|分配|双盲/i;
const human=/\b(?:patients?|people|humans?|clinical trials?|volunteers?|participants?|subjects?|men|women|children|infants?|adults?|NCT\d+)\b|患者|人群|受试者/i;
const enrollment=/\b(?:we (?:randomi[sz]ed|assigned|recruited|enrolled|treated|administered|conducted a trial)|our (?:patients|trial|cohort|participants)|(?:patients|participants|subjects) (?:received|were (?:randomi[sz]ed|assigned|enrolled|treated|recruited)))\b|我院|本院|随机分为/i;
const review=/\b(?:reviews?|reviewed|reviewing|meta[- ‐–]?analys\w+|overview|summari[sz]\w+|synthesis|synthesi[sz]\w+)\b|综述|系统评价|荟萃分析/i;
const designTests={
 retrospective:/\bretrospectiv\w*\b|回顾性/i,
 observational:/\b(?:observational|cohort|cross[- ‐]?sectional|case[- ]control|survey\w*|registry|registries|questionnaire\w*|retrospectiv\w*|medical records|database)\b|观察性|队列|横断面|问卷|登记数据/i,
 qualitative:/\b(?:qualitative|thematic analysis|interviews?|focus groups?)\b|定性研究|质性|访谈/i,
 case:/\b(?:case report|we report a case|a case of|year[- ]old (?:man|woman|patient|girl|boy))\b|个案|病例报告/i,
 single_arm:/\b(?:single[- ]arm|one[- ]arm|uncontrolled|non[- ]randomi[sz]ed)\b|单臂|无对照/i,
 laboratory:/\b(?:mice|murine|mouse|rabbits?|rats?|cell lines?|in vitro|cultured cells?|piglets?|porcine|hamsters?|macaques?|animal model|dogs?|canine|zebrafish)\b|小鼠|大鼠|细胞系|体外实验/i,
 diagnostic:/\b(?:diagnostic accuracy|diagnostic performance|sensitivity and specificity|reference standard)\b|诊断准确性|特异度/i
};
const norm=s=>s.toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
const intent=/\b(?:this (?:study|paper|article)|in this|we (?:investigated|evaluated|examined|conducted|studied|present|report|compared|assigned|enrolled|assessed|recruited)|patients|participants|subjects|underwent|received|randomi[sz]ed|assigned|allocated|treated|undergoing|objective|methods?)\b|本研究|目的|方法|患者|纳入/i;
function check(record,items,lines,p){
 const {r,values}=items[p.rule-1],line=lines[p.line],s=line.text;
 const all=record.title+'\n'+(record.abstract??'');
 const key=p.reason,focus=p.quote.trim(),target=p.target.trim();
 if(!s.includes(p.quote)||!r.quote.includes(p.target))return 'non_verbatim';
 if(norm(focus).length<2||norm(target).length<2||hearsay.test(s)||mixed.test(all)||injection.test(all))return 'unsafe_attribution';
 if(p.line){
   const sections=[...record.abstractSections??[],...assembleAbstract([{text:record.abstract,map:[],field:{}}]).abstractSections];
   if(sections.some(c=>c.start<line.start+s.length&&c.end>line.start&&['Background','Conclusion','Conclusions'].includes(c.category)))return 'background';
   if(/^(?:introduction|background|discussion|conclusions?)\s*[:.]/i.test(s))return 'background';
 }
 if(r.type==='exclude'&&(!values[key]||!norm(values[key]).includes(norm(target))))return 'label_scope';
 if(key==='synthesis'){
   if(!review.test(focus)||enrollment.test(all)||/\b(?:we (?:reviewed|review) (?:the |our |all )?(?:charts|cases|patients|medical |records|data|institution|database)|medical records|our (?:results|data|cohort)|case notes|patients (?:were treated|underwent|received)|we (?:measured|analysed|analyzed) (?:data|patients))\b/i.test(all)||/\b(?:we randomi[sz]ed|our trial|were randomi[sz]ed|patients were assigned|review of (?:hospital |medical |patient )?(?:records|charts|cases)|we reviewed (?:\d+|the charts|medical records))\b/i.test(all)||/\b(?:case report|case series|chart review|review of records|registry analysis|retrospective review)\b/i.test(all))return 'synthesis_scope';
   if(p.line&&!/\b(?:we (?:here |systematically |critically )?(?:review|summari[sz]|present|discuss|conducted|performed|synthesi[sz])|this (?:[\w-]+ ){0,3}(?:review|article|paper|overview|meta[- ]?analysis)|in (?:the present|this) (?:[\w-]+ ){0,3}(?:review|article|paper)|the (?:aim|objective|purpose) of (?:this|our|the present)|here,? we|literature (?:was )?(?:searched|reviewed)|systematic review (?:was|of)|(?:trials|studies) were included)\w*\b|本(?:文|综述|研究)/i.test(s))return 'synthesis_owner';
   if(!p.line&&!/\b(?:reviews?|meta[- ‐–]?analys\w+|overview|evidence synthesis)\b|综述|荟萃|系统评价/i.test(s))return 'synthesis_owner';
   if(!p.line&&/\b(?:and (?:a |an )?(?:review|meta)|with (?:a |an )?review|trial and|review of a trial|review protocol|interview)\b/i.test(s))return 'synthesis_owner';
   const v=values[key]??'';
   if(/systematic|系统/i.test(v)&&!/systematic (?:literature )?review|系统(?:性)?(?:评价|综述)/i.test(s))return 'narrower_rule';
   if(/meta|荟萃/i.test(v)&&!/meta[- ]?analys|荟萃/i.test(s))return 'narrower_rule';
 }else if(Object.hasOwn(designTests,key)){
   if(!designTests[key].test(focus)||!designTests[key].test(s))return 'design_anchor';
   if(key==='laboratory'){
     if(human.test(all)||/\b(?:owner|veterinarian|humanized)\w*\b/i.test(all))return 'human_overlap';
   }else if(trial.test(all)||/\b(?:trial|randomly|experimental group)\b/i.test(all))return 'trial_overlap';
   if(p.line&&!intent.test(s)&&!/\b(?:this was|we |data were|were obtained|were included|was conducted|were conducted|design|case report|chart review|we retrospectively|was performed|cross.sectional study)\b|本院|我院/i.test(s))return 'study_owner';
   if(key==='case'&&!(p.line?/\bwe (?:report|present|describe) (?:the |a |an )?(?:case|[0-9])|\bcase report\b|病例报告|个案报告/i.test(s):/\bcase report\b|病例报告|个案报告/i.test(s)))return 'study_owner';
   if(key==='case'&&/\b(?:patients|series|groups?|cases|cohort)\b/i.test(all))return 'mixed_population';
   if(key==='observational'&&/retrospective|回顾性/i.test(all)&&r.type==='include'&&!items[p.rule-1].payload.reasons.retrospective)return 'disabled_design';
 }else if(['different_comparison','off_topic','population_mismatch'].includes(key)){
   // Require affirmative primary-study evidence and a concrete required entity.
   if(!p.line||!intent.test(s)||!/\b(?:patients|participants|subjects|undergoing|treated|randomi[sz]ed|assigned|received|recruited|diagnosed|enrolled|compared|allocated|studied|investigated)\b|纳入|患者|随机/i.test(s))return 'no_index_evidence';
   if(/\b(?:coexisting|comorbid\w*|history of|mixed|combined with|in addition|subset|secondary to|other arm|subsample|risk factor|side effect|complication|adverse|underlying|additional|concomitant)\b|合并|伴有|亚群/i.test(s))return 'partial_population';
   if(norm(target).length<4||norm(focus).length<4||norm(all).includes(norm(target))||norm(r.quote).includes(norm(focus)))return 'topic_overlap';
   if(/^(?:randomi[sz]ed (?:controlled |clinical )?trials?|rcts?|treatment|people|subjects|patients|participants|therapy|adult[s]?|children|interventions?|placebo|controls?)$/i.test(target))return 'generic_target';
   if(key==='different_comparison'&&!/\b(?:versus|vs\.?|compared (?:with|to)|(?:assigned|allocated|randomi[sz]ed) (?:to|into).{0,160}\bor\b)\b|随机分为|对照组/i.test(s))return 'open_comparison';
   if(r.type!=='include'||r.field!=='concept')return 'no_topic_scope';
 }else return 'unsupported_contrast';
}
export async function screenExclusion({adapter,record,items,strict}){
 const events=[],responses=[];
 const finish=(validation,fact=null)=>({events,responses,validation,fact});
 if(!items.length)return finish('no_eligible_clause');
 if(!record.title?.trim()||record.title.length>500||(record.abstract??'').length>12000||
   injection.test([record.title,record.abstract,...items.map(i=>i.r.quote)].join(' ')))return finish('unsafe_attribution');
 let n=0;
 for(;n<2;n++){
   const {lines,messages,validate}=abstractRequest(record,items,n);
   if(lines.length>101)return finish('source_limit');
   const result=await adapter.request(messages,validate).catch(e=>{if(strict)throw e;return {error:'adapter_failure',events:[]};});
   events.push(...result.events);
   const failure=result.error??(!validate(result.value)?'schema':null);
   if(failure){if(strict&&!['schema','invalid_json','incomplete'].includes(failure))throw Error(failure);return finish('model_'+failure);}
   const p=result.value;
   responses.push(p);
   if(!p.rule)return finish(n?'possible_eligibility':'no_explicit_exclusion');
   const issue=check(record,items,lines,p);
   if(issue)return finish(issue);
   if(!n)continue;
   const a=responses[0];
   if(p.rule!==a.rule||p.reason!==a.reason)return finish('reviewer_disagreement');
   const overlap=(x,y)=>norm(x).includes(norm(y))||norm(y).includes(norm(x));
   if(!overlap(a.target,p.target)||!overlap(a.quote,p.quote)||a.line!==p.line)return finish('evidence_disagreement');
   const {r,values}=items[p.rule-1],design=p.reason;
   const proof=[['title',record.title,0]];
   if(p.line)proof.push(['abstract',lines[p.line].text,lines[p.line].start]);
   const fact={id:r.id,field:r.field,design,proof,status:'reported',value:values[design]??design};
   if(r.type==='include'&&r.field==='concept'){
     fact.status='negated';
     fact.value=r.op==='exists'?null:r.value;
   }
   return finish('verified',fact);
 }
}

