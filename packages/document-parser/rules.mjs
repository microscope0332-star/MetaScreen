import {createHash} from 'node:crypto';
import {validIR,validRule} from '../shared-schema/criteria-ir-v2.mjs';
import {exclusionKind} from '../shared-schema/exclusions.mjs';
import {initialLabels} from '../shared-schema/screening-tags.mjs';
import {trialParagraph} from './trial-eligibility.mjs';
import {directedList} from './directed-list.mjs';
import {structuredDraft,autoTree,grouping,groupingChoices,legacyConflict,legacyChoices,direction,answerDecision} from './eligibility.mjs';
import {questionReview} from './question-review.mjs';

const digest=s=>createHash('sha256').update(s).digest('hex').slice(0,16);
const numeric=new Set(['greater_than','greater_or_equal','less_than','less_or_equal']);
const calendar=['年','岁','year','years','月','个月','month','months','周','week','weeks','天','day','days'];
const units=new Map([['age',calendar],['duration',calendar],['count',['','人','例','participants']],
  ['dose',['Gy','cGy','mGy','g','mg','µg','μg','ug','mg/kg','µg/kg','ug/kg']],['proportion',['%','1']]]);
const quantitative=r=>units.has(r.field)&&[r.value].flat().some(v=>typeof v==='number');
const nonGating=r=>r.type==='context'||['cross_record','extraction'].includes(r.stage);
export function question(p,text){return {id:'q_'+digest(p+'|'+text),p,text,answer:''};}
function manual(block){
  return {id:'p'+block.index,p:block.index,quote:block.text,description:block.text,category:'other',type:'context',stage:'fulltext',
    mode:'semantic',required:false,field:'other',op:'semantic_match',value:block.text,unit:'',en:'Manual assessment'};
}
function annotate(rule){
  return {...rule,reasonCode:'r_'+digest(rule.id),unknownPolicy:'review',ambiguityFlags:[]};
}
function tagFor(r) {
  return {...initialLabels(r),reasonCode:r.reasonCode,labelZh:r.id==='trial_eligibility'?'不符合随机试验纳入标准':r.type==='exclude'?r.description:'未满足：'+r.description,labelEn:r.en,description:r.description,
    relatedCriterionIds:[r.id],sourceText:r.quote,priority:r.type==='exclude'?10:20,origin:r.type==='exclude'?'explicit':'inferred',status:'suggested'};
}
function checkPredicate(r,source){
  const block=source.blocks[r.p];
  if(!block||!r.quote.trim()||!block.text.includes(r.quote))return '引文与原文位置不符';
  if(nonGating(r)&&r.required)return '补充、跨文献及背景条件不能作为单篇硬门槛';
  const values=Array.isArray(r.value)?r.value:[r.value];
  if(numeric.has(r.op)&&typeof r.value!=='number')return '阈值需要数值';
  if(r.op==='between'&&(values.length!==2||!values.every(v=>typeof v==='number')||values[0]>values[1]))return '区间需要两个有序数值';
  if(['in_set','not_in_set'].includes(r.op)&&(!Array.isArray(r.value)||!values.every(v=>typeof v==='string')))return '集合需要文字列表';
  if(r.op==='exists'&&typeof r.value!=='boolean')return '存在性条件需要布尔值';
  if(['contains_concept','not_contains_concept','semantic_match'].includes(r.op)&&typeof r.value!=='string')return '语义条件需要文字';
  if(['equals','not_equals'].includes(r.op)&&Array.isArray(r.value))return '相等比较需要单个值';
  const nums=(r.quote.normalize('NFKC').replace(/(?<=\d)[-–](?=\d)/g,' ').match(/[-−]?\d+(?:\.\d+)?/g)??[]).map(n=>Number(n.replace('−','-')));
  if(values.some(v=>typeof v==='number'&&!nums.includes(v)))return '阈值未在引文中找到';
  if(values.some(v=>typeof v==='string'&&!r.quote.includes(v)))return '比较文字未在引文中找到';
  if(numeric.has(r.op)){
    const signs={'>=':'greater_or_equal','≥':'greater_or_equal','<=':'less_or_equal','≤':'less_or_equal','>':'greater_than','<':'less_than'};
    const comparisons=[...r.quote.normalize('NFKC').matchAll(/(>=|<=|≥|≤|>|<)\s*(-?\d+(?:\.\d+)?)/g)];
    if(comparisons.some(m=>Number(m[2])===r.value&&signs[m[1]]!==r.op))return '比较方向与原文明示符号不符';
  }
  if(quantitative(r)&&!units.get(r.field).includes(r.unit))return '数值单位缺失或不适用于该字段';
  if(r.unit&&!r.quote.includes(r.unit))return '单位未在引文中找到';
  if(r.unit&&quantitative(r)){
    const at=r.quote.lastIndexOf(r.unit);
    const before=r.quote[at-1]??'',after=r.quote[at+r.unit.length]??'';
    if(/[A-Za-zµμ/]/u.test(before+after))return '单位与原文边界不符';
  }
  return null;
}
export function treeError(ir){
  const required=new Map(ir.rules.filter(r=>r.required).map(r=>[r.id,r]));
  const seen=new Set();
  function visit(node,negative=false,depth=0){
    if(!node||typeof node!=='object'||depth>32)return false;
    if(node.atom){
      const rule=required.get(node.atom);seen.add(node.atom);
      return !!rule&&(rule.type==='exclude')===negative&&Object.keys(node).length===1;
    }
    if(node.op==='NOT')return Object.keys(node).length===2&&visit(node.child,!negative,depth+1);
    return ['AND','OR'].includes(node.op)&&Object.keys(node).length===2&&Array.isArray(node.children)&&node.children.length>=2&&node.children.every(n=>visit(n,negative,depth+1));
  }
  return (!ir.tree||!visit(ir.tree)||seen.size!==required.size)?'核对必需条件、排除条件的 NOT 及 AND/OR 分组，补全纳入逻辑树。':null;
}
function issues(ir,source){
  const found=[];
  const add=(p,s)=>found.push(question(p,s));
  for(const b of source.blocks){
    const rules=ir.rules.filter(r=>r.p===b.index);
    if(!(b.sectionTitle??b.heading)&&!rules.length)add(b.index,'本段没有对应规则，请补录或说明本段用途。');
    if(!rules.length)continue;
    let remainder=b.text;
    for(const r of rules.toSorted((a,b)=>b.quote.length-a.quote.length))remainder=remainder.replaceAll(r.quote,' ');
    const residual=remainder.replace(/^[\s\d.)、#*-]+/,'').replace(/[\s\p{P}\p{S}]/gu,'');
    if(residual.length>=4)add(b.index,'本段仍有未被引文覆盖的文字，请核对是否遗漏条件：'+remainder.trim().slice(0,120));
    if(rules.some(r=>r.category==='comparator'&&r.required&&!r.id.startsWith('list_')))add(b.index,'该比较条件对所有研究均为硬性要求吗？');
    if(/无论剂量|不限剂量|regardless of dose/i.test(b.text)&&source.blocks.some(other=>other.index!==b.index&&/成分或剂量|report.{0,16}dose/i.test(other.text)))add(b.index,'剂量强度不限与方案剂量须报告如何同时适用？');
    const t=b.text;
    if(rules.some(r=>r.field==='age'&&r.op==='semantic_match'&&/\d/.test(r.quote)))
      add(b.index,'年龄数值尚未绑定明确单位，请核对原文，不能默认按岁计算。');
    if(rules.some(r=>r.field==='design'&&r.type==='include'&&r.op==='in_set'&&r.required))
      add(b.index,'请确认列出的研究设计为备选关系，且没有遗漏其他允许的设计或例外。');
    if(/(?:且|并且|\band\b).*?(?:或|\bor\b)|(?:或|\bor\b).*?(?:且|\band\b)/i.test(t))add(b.index,'请确认并列和备选条件的分组。');
    if(/(?:n\s*[≥><=]|样本量|sample size)/i.test(t))add(b.index,'样本量阈值适用于哪些设计、组别或亚组？');
    if(/随访|follow.up/i.test(t)&&/\d+(?:\.\d+)?\s*(?:个?月|年|天|周|months?|years?|weeks?|days?)/i.test(t)&&!/中位|最短|每位|median|minimum/i.test(t))add(b.index,'随访期限按个体、均值、中位数还是最短随访判断？');
    if(/除非|例外|混合年龄|unless|except/i.test(t))add(b.index,'请确认例外适用的人群及所需分层证据。');
    if(rules.some(r=>r.field==='age'&&r.op==='between')&&!/含端点|inclusive/i.test(t))add(b.index,'年龄区间是否包含两个端点？');
    if(rules.some(r=>r.field==='dose'&&numeric.has(r.op)&&!r.unit))add(b.index,'剂量阈值采用什么单位？');
    if(rules.some(r=>r.stage==='abstract'&&r.required)&&/全文|full.text|补充|supplement/i.test(b.section+' '+t))add(b.index,'请确认本项能否作为摘要阶段硬门槛。');
    if(/忽略.{0,6}指令|ignore.{0,30}instructions|system prompt/i.test(t))add(b.index,'本段含操作指令，请核实是否属于研究标准。');
  }
  const groups=new Map();
  for(const r of ir.rules){
    const k=[r.category,r.field,r.op,r.unit].join('|');
    for(const other of groups.get(k)??[]){
      if((r.type!==other.type&&JSON.stringify(r.value)===JSON.stringify(other.value))||
        (numeric.has(r.op)&&r.value!==other.value))
        add(r.p,'与第 '+(other.p+1)+' 段的取值或纳排方向可能冲突，请核对适用范围。');
    }
    groups.set(k,[...(groups.get(k)??[]),r]);
  }
  return found;
}
export function draft(source,raw=null,method='manual',{repairPending=false}={}){
  if(!raw){
    raw=directedList(source);
    if(raw)method='directed-list.v1';
    else if((raw=trialParagraph(source)))method='trial-eligibility.v1';
    else if((raw=structuredDraft(source)))method='structured.v1';
  }
  if(raw&&(!Array.isArray(raw.rules)||!raw.rules.length||raw.rules.length>1500||!Array.isArray(raw.questions)||typeof raw.framework!=='string'))throw Error('invalid_extraction');
  const ir={schemaVersion:2,framework:raw?.framework||'待分类',method,rules:[],questions:[],tags:[],tree:raw?.tree??null};
  const ids=new Set();
  for(const item of raw?.rules??[]){
    if(!item||typeof item.id!=='string'){
      ir.questions.push(question(0,'模型返回了缺少标识的条件，请对照原文补录。'));
      continue;
    }
    const r=annotate(item);
    if(method==='structured.v1' && r.type==='exclude' && r.required && r.id.startsWith('line_')){
      const clause=r.quote.replace(/^(?:\d+[.)、]|[-*•])\s*/,'');
      if(exclusionKind(clause)) Object.assign(r,{mode:'hybrid',op:'contains_concept',quote:clause,value:clause,description:clause});
    }
    // A model may copy the field name ("age") as a unit. Preserve the
    // verbatim threshold for review, never invent years or drop the gate.
    if(validRule(r)&&r.field==='age'&&quantitative(r)
      &&!/(?:years?|months?|weeks?|days?|岁|年|月|周|天)/iu.test(r.quote)
      &&['数值单位缺失或不适用于该字段','单位未在引文中找到'].includes(checkPredicate(r,source))){
      Object.assign(r,{mode:'semantic',op:'semantic_match',value:r.quote,unit:'',description:r.quote});
    }
    const problem=!validRule(r)||ids.has(r.id)?'规则字段或编号无效':checkPredicate(r,source);
    if(problem){
      const p=Number.isInteger(item.p)&&source.blocks[item.p]?item.p:0;
      ir.questions.push(question(p,'模型候选已退回，请按原文重建条件（'+problem+'；候选 '+String(item?.id??'?').slice(0,64)+'）。'));
      continue;
    }
    ir.rules.push(r);ids.add(r.id);
  }
  for(const b of source.blocks){
    if((b.sectionTitle??b.heading)||ir.rules.some(r=>r.p===b.index))continue;
    let r=manual(b);
    // Recover a fully omitted, explicitly directed bullet only as an unresolved
    // draft. No executable interpretation can be inferred from its heading.
    const section=b.section?.toLowerCase();
    const include=['inclusion','inclusion criteria','纳入标准'].includes(section);
    const exclude=['exclusion','exclusion criteria','排除标准'].includes(section);
    if(raw&&(include||exclude)&&/^\s*[-*•]\s+\S/.test(b.text)
      &&!/ignore|instruction|忽略|指令|示例|example|supplement|补充|duplicate|重复发表/i.test(b.text)){
      r={...r,type:include?'include':'exclude',required:true,en:'Unresolved eligibility bullet'};
      ir.questions.push(question(b.index,'该条未生成可核验原子，已按标题暂列全文复核。请补录条件并确认方向、阶段和逻辑。'));
    }
    while(ids.has(r.id))r.id+='_';
    ir.rules.push(annotate(r));ids.add(r.id);
    ir.questions.push(question(b.index,'请人工拆解本段，或确认它仅提供背景信息。'));
  }
  for(const q of raw?.questions??[]){
    if(!q||!Number.isInteger(q.p)||!source.blocks[q.p]||typeof q.text!=='string'||!q.text.trim())throw Error('invalid_extraction');
    ir.questions.push(question(q.p,q.text));
  }
  if(ir.tree&&treeError(ir)){
    ir.tree=null;ir.questions.push(question(0,'模型逻辑树的引用、覆盖或否定方向无效，请重建逻辑关系。'));
  }
  ir.questions.push(...issues(ir,source));
  ir.questions=[...new Map(ir.questions.map(q=>[q.id,q])).values()];
  if(!ir.tree && !repairPending)ir.tree=autoTree(ir.rules,ir.questions);
  ir.tags=ir.rules.filter(r=>r.required||r.type==='exclude').map(tagFor);
  for(const r of ir.rules)r.ambiguityFlags=ir.questions.filter(q=>q.p===r.p).map(q=>q.id);
  if(!validIR(ir))throw Error('invalid_extraction');
  return ir;
}
// Pre-structured drafts stored the answers separately from the placeholder rules.
// Upgrade only an untouched placeholder set. Never rewrite a historical version.
export function recoverLegacyDraft(source,previous){
  if(previous.method!=='manual'||previous.tree||previous.tags.length||!previous.rules.length)return null;
  const rows=source.blocks.filter(b=>!(b.sectionTitle??b.heading));
  if(rows.length!==previous.rules.length || rows.some((b,i)=>{
    const original=manual(b);
    return Object.keys(original).some(k=>previous.rules[i][k]!==original[k]);
  }))return null;
  let next=draft(source);
  if(next.method==='manual')return null;
  const prior=new Map(previous.questions.map(q=>[q.id,q]));
  for(const q of next.questions){
    const old=prior.get(q.id);
    if(old?.answer.trim() && old.text===q.text && old.p===q.p){
      if(q.text.startsWith('请人工拆解本段') && old.answer==='用作筛选条件' &&
         direction(source.blocks[q.p])==='context')continue;
      next=answerDecision(next,source,q,old.answer);
    }
  }
  const conflicts=new Set(previous.questions.filter(q=>q.text.startsWith('请人工拆解本段') &&
    q.answer==='仅作背景或后续提取').map(q=>q.p));
  for(const p of conflicts){
    if(next.rules.some(r=>r.required && r.p===p && r.type===direction(source.blocks[p])))
      next.questions.push(question(p,legacyConflict));
  }
  if(!next.tree || treeError(next) || !validIR(next))return null;
  next.tags=next.rules.filter(r=>r.required||r.type==='exclude').map(tagFor);
  return reviewDraft(structuredClone(next),next,source);
}
export function reviewDraft(input,previous,source,lock=false){
  if(!validIR(input)||input.method!==previous.method)throw Error('invalid_ir');
  // Presentation hints belong to the saved interpretation. A client cannot insert
  // a note to bypass review. Changed rules use fresh local triage until regrouped.
  delete input.reviewCards;
  const semantics=ir=>JSON.stringify([ir.rules.map(({ambiguityFlags,...rule})=>rule),ir.tree]);
  if(previous.reviewCards&&semantics(input)===semantics(previous))input.reviewCards=previous.reviewCards;
  const ids=new Set(),codes=new Set(),questions=new Map(previous.questions.map(q=>[q.id,q]));
  for(const r of input.rules){
    if(ids.has(r.id)||r.reasonCode!=='r_'+digest(r.id)||checkPredicate(r,source))throw Error('invalid_rule');
    ids.add(r.id);
  }
  const answers=new Map(input.questions.map(q=>[q.id,q]));
  if(answers.size!==input.questions.length||answers.size!==questions.size||
    [...questions].some(([id,q])=>answers.get(id)?.text!==q.text||answers.get(id)?.p!==q.p))throw Error('invalid_questions');
  for(const q of issues(input,source))if(!answers.has(q.id))answers.set(q.id,q);
  input.questions=[...answers.values()];
  for(const r of input.rules)r.ambiguityFlags=input.questions.filter(q=>q.p===r.p).map(q=>q.id);
  const expected=new Map(input.rules.filter(r=>r.required||r.type==='exclude').map(r=>[r.reasonCode,tagFor(r)]));
  for(const t of input.tags){
    if(codes.has(t.reasonCode))throw Error('invalid_tags');
    codes.add(t.reasonCode);
  }
  input.tags=[...expected].map(([code,base])=>{
    const edit=input.tags.find(t=>t.reasonCode===code);
    const old=previous.tags.find(t=>t.reasonCode===code);
    if(!edit)return base;
    const changed=old&&(old.sourceText!==base.sourceText||old.origin!==base.origin||old.description!==base.description);
    if(!changed&&edit.initialLabels&&base.initialLabels){
      const edits=new Map(edit.initialLabels.map(x=>[x.key,x]));
      if(edits.size!==edit.initialLabels.length||edit.initialLabels.some(x=>!x.label.trim()||!base.initialLabels.some(b=>b.key===x.key)))throw Error('invalid_tags');
      base.initialLabels=base.initialLabels.map(x=>edits.get(x.key)??x);
    }
    return {...base,labelZh:edit.labelZh,labelEn:edit.labelEn,priority:edit.priority,status:changed?'suggested':edit.status};
  });
  if(lock && input.questions.some(q=>q.text===legacyConflict&&!legacyChoices.includes(q.answer)))throw Error('unresolved_review');
  if(input.tree&&treeError(input))throw Error('invalid_tree');
  const cards=questionReview(input,source);
  for(const card of cards){
    const lead=answers.get(card.id);
    if(lock && card.kind==='decision' && lead.text===grouping && !groupingChoices.includes(lead.answer))throw Error('unresolved_review');
    for(const id of card.ids){
      answers.get(id).review={kind:card.kind==='case'?'case_review':card.kind==='decision'&&id!==card.id?'linked':card.kind,decisionId:card.id,summary:card.title};
    }
  }
  if(lock&&(cards.some(c=>c.kind==='decision'&&!answers.get(c.id).answer.trim())||treeError(input)))throw Error('unresolved_review');
  return input;
}
export {annotate,tagFor};

