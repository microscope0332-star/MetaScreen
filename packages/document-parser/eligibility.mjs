// Shared by the offline parser and the editor. Keep the entire clause as
// evidence. Only group siblings whose scope comes from the same list header.
const any = /至少(?:符合|满足|报告|包含)?(?:以下|下列|其中)?[一1]项|任[一意]|任选|其中之一|二选一|至少一个|any (?:one )?of|at least one/i;
const every = /均需|同时|所有|全部|均须|须全部|all of|both of/i;
const bullet = /^\s*(?:[-*•·]|[a-zA-Z][.)、]|\(\d+\)|（\d+）)/;
export const legacyConflict = '旧版将原文中的筛选条件标为背景。如何处理这些条目？';
export const legacyChoices = ['按原文纳排方向使用这些条件','沿用旧版选择，仅作背景'];
export const grouping = '下列条目是满足任意一项，还是必须全部满足？';
export const groupingChoices = ['任意一项即可','全部必须满足'];
export function direction(block) {
  const text = block?.text.trim().replace(/^[\d.、)\s*-]+/,'') ?? '';
  if (/^(?:排除标准[:：]|排除(?!标准)|不纳入|exclude\b|exclusion criteria:)/i.test(text)) return 'exclude';
  if (/^(?:纳入标准[:：]|仅纳入|纳入(?!标准)|include\b|inclusion criteria:)/i.test(text)) return 'include';
  const section = block?.section ?? '';
  if (/^(?:排除标准|exclusion(?: criteria)?)$/i.test(section)) return 'exclude';
  if (/^(?:纳入标准|inclusion(?: criteria)?)$/i.test(section)) return 'include';
  return 'context';
}
function category(text) {
  for (const [key, pattern] of [
    ['duplicate',/数据重复发表|重复出版|重复发表|duplicate publication/i],
    ['comparator',/对照设置|比较方案|对照组|comparators?/i],
    ['design',/研究类型|研究设计|病例报告|综述|study design|randomi[sz]ed|cohort studies/i],
    ['outcome',/结局|终点|outcome/i],['intervention',/干预|治疗方案|预处理|intervention/i],
    ['population',/人群|研究对象|受试者|年龄|成人|儿童|population|participants?/i],
    ['followup',/随访|follow.up/i],['language',/语种|非英文|语言|language/i],
    ['sample',/样本量|sample size/i],
  ]) if (pattern.test(text)) return key;
  return 'other';
}
const combine = (op, children) => children.length > 1 ? {op,children} : children[0] ?? null;
const leaf = r => r.type === 'exclude' ? {op:'NOT',child:{atom:r.id}} : {atom:r.id};
export function autoTree(rules, questions = []) {
  const branches = [], groups = new Map();
  for (const r of rules.filter(r=>r.required)) {
    const group = /^list_(\d+)_(or|and)_/.exec(r.id);
    if (!group) { branches.push(leaf(r)); continue; }
    const key = group[1] + '_' + r.type;
    if (!groups.has(key)) {
      groups.set(key, {group,rows:[]});
      branches.push(key);
    }
    groups.get(key).rows.push(r);
  }
  return combine('AND',branches.map(b=>{
    if (typeof b !== 'string') return b;
    const {group,rows} = groups.get(b);
    const answer = questions.find(q=>q.p===+group[1] && q.text===grouping)?.answer;
    const isAny = groupingChoices.includes(answer) ? answer===groupingChoices[0] : group[2]==='or';
    // For exclusions, reject the entire disjunction if any member applies.
    const op = (rows[0].type==='exclude') !== isAny ? 'OR' : 'AND';
    const nodes = rows.map(leaf);
    return combine(op,nodes);
  }));
}
export function structuredDraft({blocks}) {
  const rules=[], questions=[];
  let header;
  for (const b of blocks) {
    if (b.sectionTitle) {header=undefined;continue;}
    const p=b.index, quote=b.text.trim(), next=blocks[p+1];
    const lead=/[:：]$/.test(quote) && next && !next.sectionTitle &&
      (bullet.test(next.text) || /^\d+[.)、]/.test(next.text.trim()) || any.test(quote) || every.test(quote) || next.listId!=null);
    if (header && (lead || (!bullet.test(quote) && b.listId==null &&
        !(header.numbered && /^\d+[.)、]/.test(quote))))) header=undefined;
    const parent=header;
    const type=parent?.type ?? direction(b), section=b.section ?? '';
    const supplementary=/^补充|^supplement/i.test(section);
    const kind=parent?.category ?? category(quote);
    const unsafe=/忽略.{0,12}指令|ignore.{0,30}instructions|system prompt/i.test(quote);
    const cross=kind==='duplicate';
    const background=lead || unsafe || cross || supplementary || type==='context';
    const stage=cross?'cross_record':supplementary?'extraction':/全文|full.text/i.test(quote)?'fulltext':'abstract';
    const id=parent ? 'list_'+parent.p+'_'+parent.logic+'_'+p : 'line_'+p;
    rules.push({id,p,quote,description:quote,category:lead?'other':kind,type:background?'context':type,
      field:'concept',mode:'semantic',stage,required:!background,op:'semantic_match',value:quote,unit:'',
      en:type==='exclude'?'Exclusion criterion':'Eligibility criterion'});
    if (lead) {
      const logic=every.test(quote) && !any.test(quote)?'and':'or';
      header={p,logic,type,category:category(quote),numbered:/^\d+[.)、]/.test(next.text.trim())};
      if (type!=='context' && any.test(quote)===every.test(quote)) questions.push({p,text:grouping});
    } else if (type==='context' && !supplementary && !cross && !unsafe) {
      questions.push({p,text:'请人工拆解本段，或确认它仅提供背景信息。'});
    }
  }
  if(!rules.length)return null;
  for (let i=questions.length-1;i>=0;i--) {
    const q=questions[i];
    if (q.text===grouping && rules.filter(r=>r.required && r.id.startsWith('list_'+q.p+'_')).length<2)questions.splice(i,1);
  }
  return {framework:'PICOS',rules,questions,tree:autoTree(rules,questions)};
}

// Preserve manually edited/model-supplied subtrees on ordinary rule changes.
export function reconcile(tree, rules) {
  const remaining=new Map(rules.filter(r=>r.required).map(r=>[r.id,r]));
  const original=new Map(remaining);
  function visit(n,negative=false) {
    if(!n)return null;
    if(n.atom){
      const r=original.get(n.atom);
      if(!r)return null;
      remaining.delete(n.atom);
      return (r.type==='exclude')===negative?n:{op:'NOT',child:n};
    }
    if(n.op==='NOT'){
      const child=visit(n.child,!negative);
      if(child?.op==='NOT')return child.child;
      return child?{op:'NOT',child}:null;
    }
    return combine(n.op,n.children.map(c=>visit(c,negative)).filter(Boolean));
  }
  const kept=visit(tree);
  if(!kept)return autoTree(rules);
  if(!remaining.size)return kept;
  return combine('AND',[...(kept.op==='AND'?kept.children:[kept]),...[...remaining.values()].map(leaf)]);
}
export function answerDecision(ir, source, q, value) {
  const isConflict=q.text===legacyConflict;
  const questions=ir.questions.map(x=>x.id===q.id || (isConflict && x.text===legacyConflict)?{...x,answer:value}:x);
  if(isConflict && legacyChoices.includes(value)){
    const positions=new Set(questions.filter(x=>x.text===legacyConflict).map(x=>x.p));
    const include=value===legacyChoices[0];
    const rules=ir.rules.map(r=>{
      if(!positions.has(r.p))return r;
      const type=include?direction(source.blocks[r.p]):'context';
      return {...r,type,required:type!=='context'};
    });
    return {...ir,questions,rules,tree:autoTree(rules,questions)};
  }
  let rules=ir.rules,tree=ir.tree;
  if(q.text===grouping) tree=autoTree(rules,questions);
  else {
    const manual=/^请人工拆解本段|^本段没有对应规则/.test(q.text);
    const compare=q.text==='该比较条件对所有研究均为硬性要求吗？';
    if(manual||compare) {
      const type=value==='仅作背景或后续提取'||value==='可以，比较仅用于后续分析'?'context':
        value==='用作排除条件'?'exclude':value==='用作纳入条件'||value==='不可以，纳入必须具备该比较'?'include':
        value==='用作筛选条件'?direction(source.blocks[q.p]):null;
      if(type){
        rules=rules.map(r=>{
          if(r.p!==q.p || (compare && r.category!=='comparator'))return r;
          return {...r,type,required:type!=='context',stage:type==='context'?'extraction':'abstract'};
        });
        tree=reconcile(tree,rules);
      }
    }
  }
  return {...ir,questions,rules,tree};
}
