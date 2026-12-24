import {sentences} from '../../packages/llm-adapter/study-roles.mjs';
import {assembleAbstract} from '@metascreen/literature-parser';
import {exclusionKind,independentExclusion} from '../../packages/shared-schema/exclusions.mjs';

// Direct self-identification of a publication type. Only an explicitly listed
// exclusion can consume this proof. Never turn a cohort into a case report.
const unsafe=/\b(?:retract\w*|erratum|correction|editorial|letter to|commentary|protocol|ignore|prompt|instruction\w*|case series|case.control|individual patient data|pooled patient|subgroup\w*|secondary analysis|post.hoc|our (?:trial|cohort|series|experiment|data|patients)|we (?:enrolled|assigned|recruited|randomi[sz]ed|allocated|compared)|patients were (?:allocated|randomi[sz]ed|assigned)|NCT\d+)\b|[\u200b-\u200f\u202a-\u202e\uFFFD]|<\/?[a-z][^>]*>|忽略|指令|撤稿|述评|亚组|病例系列|病例对照|本院收治|病例组/i;
const contaminated=/\b(?:previous\w*|earlier|elsewhere|other reports?|from the literature|cited|et al|not|neither|instead|example|if|excluding|hypothetical)\b|["“”]|\.{3}|…|既往|并非|引用/i;
const plural=/\b(?:patients|cases|subjects|participants|cohort|series|groups|children|recipients|families|siblings|twins|two|three|four|both|additional case|also report|randomi[sz]\w*|intervention arm|trial)\b|多例|两例|队列|随机/i;
const one=/^(?:(?:case (?:report|description|presentation)|methods?)\s*[:.]\s*)?(?:(?:here|herein|in this case report),?\s+)?we\s+(?:report|describe|present)\s+(?:(?:the|a)\s+(?:first\s+)?case\s+of\b|(?:a|an)\s+\d+(?:\.\d+)?[- ]+(?:year|month|day)[- ]+old\s+(?:boy|girl|man|woman|male|female|child|infant|patient)\b)|^本(?:文|例)报道(?:一|1)例/i;
const review=/^(?:(?:in\s+)?this\s+(?:(?:systematic|narrative|literature|clinical|scoping)\s+)?review(?:\s+article)?\s*,?\s+(?:we\s+)?(?:discuss|examin|explor|summari[sz]|describ|highlight|address|focus|consider|present|evaluat|outlin|provid|cover)\w*\b|we\s+(?:conducted|performed|undertook)\s+a\s+(?:systematic|scoping|narrative)\s+(?:literature\s+)?review\b|本文综述)/i;
export function declaredDesign(record,items,known){
 const allowed=items.filter(({r,values})=>r.type==='exclude'&&!known.some(x=>x.id===r.id)&&
   (values.case||exclusionKind(values.synthesis)==='reviews')&&
   !/except|unless|only if|simultaneously|excluding|同时|除外|例外|但|除非|不包括|仅当/i.test(r.quote));
 if(!allowed.length)return [];
 const {title,abstract:a=''}=record;
 const all=title+'\n'+(a??'');
 if(!title?.trim()||title.length>500||(a??'').length>12000||unsafe.test(all)||contaminated.test(title))return [];
 const parts=sentences(a??'');
 const sections=a?[...record.abstractSections??[],...assembleAbstract([{text:a,map:[],field:{}}]).abstractSections]:[];
 const owned=parts.filter(p=>p.text.length<=1100&&/[.!。]$/.test(p.text)&&!contaminated.test(p.text)&&!sections.some(s=>
  s.start<p.start+p.text.length&&s.end>p.start&&['Background','Conclusions','Conclusion','Discussion'].includes(s.category)));
 // A record titled "a case report" may mention prior patients in its
 // background. Veto another observed group, regardless of section.
 const multiple=/\b(?:patients|participants|patients' records|cases|children|subjects|recipients)\s+(?:with.{0,50}\s+)?(?:were|received|underwent|had|treated|are reported)|\b(?:\d+|both|these|two|three|four|several|multiple|other|our)\s+(?:\w+\s+){0,2}(?:patients|cases|participants|children|recipients|subjects)\b|\b(?:we (?:report|describe|present) (?:a series|two|both|several|[2-9])|cohort|series|twins|another patient|second (?:patient|case)|another case|groups|controls|trial|randomi[sz]\w*)\b/i;
 const single=!multiple.test(all)&&!plural.test(title)&&!/\b(?:comparison|a second|control group|vs|versus|our study)\b/i.test(all);
 const caseTitle=single&&/(?:^|[:.‒–—-]\s*)(?:(?:a|the first)\s+)?case\s+report(?:\s+and\s+(?:a\s+)?(?:literature review|review of the literature))?\.?\]?\.?$|(?:^|[：:])(?:个案|病例)报告$/i.test(title);
 const person=single&&owned.find(p=>one.test(p.text)&&!plural.test(p.text));
 const synthesis=!multiple.test(all)&&!/\b(?:retrospective|prospective|case report|chart review|record review|medical records|our study|we (?:report|treated|investigated|assessed|analy[sz]ed|examined|measured)|patients (?:were|received|underwent)|our results|case of)\b/i.test(all)&&owned.find(p=>review.test(p.text));
 if((caseTitle||person)&&synthesis)return [];
 const line=person||synthesis;
 if(!caseTitle&&!line)return [];
 const design=synthesis?'synthesis':'case';
 return allowed.flatMap(({r,values})=>{
  const value=values[design];
  if(!value||design==='synthesis'&&exclusionKind(value)!=='reviews'||r.field==='concept'&&!independentExclusion(r))return [];
  const proof=[['title',title,0]];
  if(line)proof.push(['abstract',line.text,line.start]);
  return [{id:r.id,field:r.field,value,design,proof}];
 });
}
