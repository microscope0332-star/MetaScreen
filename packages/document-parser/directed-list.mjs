import {directedList as parseOriginal} from './directed-list-v1.mjs';
import {comparisonList,observational} from '../shared-schema/design.mjs';
import {exclusionKind} from '../shared-schema/exclusions.mjs';

const bullet=/^(?:[-*•]\s+|\d{1,3}[.)、]\s*)(.+)$/;
// Direction belongs to the rule tree. Parse only a literal threshold on an
// explicitly named enrollment denominator or minimum follow-up measure.
function numericClause(quote){
 const m=/^(入组人数|enrolled sample size|最短随访时间|minimum follow[- ]up)\s*(<=|>=|≤|≥|<|>)\s*([1-9]\d{0,5})\s*(例|人|participants|days|weeks|months|years|天|周|个月|年)?[.。]?$/i.exec(quote);
 if(!m)return null;
 const count=/^(入组人数|enrolled)/i.test(m[1]),unit=m[4]??'';
 if(count?!/^(?:例|人|participants)?$/.test(unit):!/^(?:days|weeks|months|years|天|周|个月|年)$/.test(unit))return null;
 const op={'<':'less_than','>':'greater_than','<=':'less_or_equal','>=':'greater_or_equal','≤':'less_or_equal','≥':'greater_or_equal'}[m[2]];
 return {field:count?'count':'duration',category:count?'sample':'followup',op,mode:'hybrid',value:Number(m[3]),unit:count?'':unit};
}
function explicitList(blocks){
 const headings=blocks.filter(b=>b.sectionTitle);
 if(headings.length!==2||headings[0]!==blocks[0]||!/^(?:inclusion(?: criteria)?|纳入标准)$/i.test(headings[0].section)||
    !/^(?:exclusion(?: criteria)?|排除标准)$/i.test(headings[1].section))return null;
 const split=headings[1].index;
 if(split<2||split===blocks.length-1)return null;
 const rules=[],children=[],questions=[];
 let supported=false;
 for(const b of blocks){
   if(b.sectionTitle)continue;
   const quote=bullet.exec(b.text.trim())?.[1]?.trim();
   if(!quote||quote.length>4000||/ignore|instructions?|system prompt|忽略|指令|除外|例外|同时满足|unless|except|\bif\b|任一|以下任|或满足|下列条件|all of the following|any of the following|full[- ]text/i.test(quote))return null;
   const exclude=b.index>split;
   // Never drop the surrounding unresolved bullets. Each remains a full
   // semantic condition, even if another exclusion has a direct verifier.
   if(exclude&&(exclusionKind(quote)||numericClause(quote)))supported=true;
   const id='clause_'+b.index+'_'+rules.length;
   const r={id,p:b.index,quote,value:quote,description:quote,unit:'',required:true,stage:'abstract',
     category:'other',type:exclude?'exclude':'include',field:'concept',mode:'semantic',op:'semantic_match',
     en:exclude?'Exclusion criterion':'Unmet inclusion criterion'};
   const designs=comparisonList(quote);
   if(!exclude&&(designs||observational.test(quote)))Object.assign(r,{
     category:'design',field:'design',mode:'hybrid',op:designs?'in_set':'equals',value:designs??quote});
   rules.push(r);
   children.push(exclude?{op:'NOT',child:{atom:id}}:{atom:id});
 }
 if(!supported)return null;
 questions.push({p:1,text:'请核对逐项纳入要求及原文中可能存在的备选条件。复合条件须保留完整逻辑。'});
 return {framework:'PICOS',rules,questions,tree:{op:'AND',children}};
}

export function directedList(source){
 // List introductions supply grouping, not independent predicates.
 if(source.blocks.some(b=>!b.sectionTitle && /[:：]\s*$/.test(b.text)))return null;
 const result=parseOriginal(source,text=>exclusionKind(text)||numericClause(text))??explicitList(source.blocks);
 if(!result)return null;
 for(const r of result.rules){
   const numeric=r.type==='exclude'&&numericClause(r.quote);
   if(numeric)Object.assign(r,numeric);
 }
 const exclusions=result.rules.filter(r=>r.type==='exclude'&&r.stage==='abstract'&&(exclusionKind(r.quote)||numericClause(r.quote)));
 for(const r of exclusions)if(exclusionKind(r.quote))Object.assign(r,{mode:'hybrid',field:'concept',op:'contains_concept'});
 if(exclusions.length)result.questions.push({p:exclusions[0].p,
   text:'请确认各排除条目相互独立，完整命中一条即可建议排除。条目内的并列要求仍需同时成立，存在例外时请调整逻辑树。'});
 return result;
}

