import {grouping,groupingChoices,direction,legacyConflict,legacyChoices} from './eligibility.mjs';
// A card may reference several original checks. Only interchangeable decisions share an answer.
// Deferrals stay explicit in locked IR so downstream screening can retain human review.
export function questionReview(ir,source){
  const byId=new Map(ir.questions.map(q=>[q.id,q]));
  const used=new Set(),cards=[];
  function add(kind,spec){
    const members=spec.ids.map(id=>byId.get(id)).filter(q=>q&&!used.has(q.id));
    if(!members.length)return;
    const answered=members.filter(q=>q.answer.trim());
    // Preserve distinct earlier determinations and ask the researcher to reconcile them.
    if(kind==='decision'&&new Set(answered.map(q=>q.answer.trim())).size>1){
      for(const q of members)add('decision',{...spec,ids:[q.id],title:q.text,example:'同组已有不同答复，请核对本项口径。',choices:[]});
      return;
    }
    // Use a stable primary check, independent of transient typing or clearing an answer.
    const lead=members[0];
    members.forEach(q=>used.add(q.id));
    cards.push({kind,id:lead.id,ids:members.map(q=>q.id),title:spec.title,example:spec.example??'',
      sources:[...new Set([...(spec.sources??[]),...members.map(q=>q.p)])],choices:spec.choices??[]});
  }
  const conflicts=ir.questions.filter(q=>q.text===legacyConflict);
  if(conflicts.length)add('decision',{ids:conflicts.map(q=>q.id),title:legacyConflict,
    example:'以下 '+conflicts.length+' 条已按原文预览。请确认是否保留这些条件。旧版本和原答复仍可查看。',
    choices:legacyChoices});
  // Decisions with executable choices must retain their exact local choices.
  for(const card of ir.reviewCards??[]){
    if(!card.ids.some(id=>byId.get(id)?.text===legacyConflict||byId.get(id)?.text===grouping||/^请人工拆解本段|^该比较条件对所有研究/.test(byId.get(id)?.text??'')))add(card.kind,card);
  }
  const rulesAt=p=>ir.rules.filter(r=>r.p===p);
  const textAt=p=>source.blocks[p]?.text?.trim()??'';
  const draftCheck=q=>q.text.startsWith('模型候选已退回')||q.text.startsWith('请人工拆解本段')||q.text.startsWith('本段没有对应规则');
  const processed=new Map();
  // Combine a generated scope reminder with its specific question only within the
  // same paragraph and measurement. Keep separate substantive questions and answers.
  const reminders=[
    ['样本量阈值适用于哪些设计、组别或亚组？',/样本量|sample size|每组|每臂/i],
    ['随访期限按个体、均值、中位数还是最短随访判断？',/中位|平均|最短|median|minimum/i],
    ['请确认例外适用的人群及所需分层证据。',/分层|单独报告|亚组|subgroup/i],
    ['年龄区间是否包含两个端点？',/端点|含边界|inclusive/i],
  ];
  for(const [reminder,pattern] of reminders){
    for(const generic of ir.questions.filter(q=>!used.has(q.id)&&q.text===reminder)){
      const candidates=ir.questions.filter(q=>!used.has(q.id)&&q.p===generic.p&&q.text!==reminder&&pattern.test(q.text)&&!draftCheck(q)&&!reminders.some(([text])=>q.text===text));
      if(candidates.length===1){
        const specific=candidates[0];
        const ids=processed.get(specific.id)??[specific.id];
        ids.push(generic.id);processed.set(specific.id,ids);
      }
    }
  }
  const linked=new Set([...processed.values()].flatMap(ids=>ids.slice(1)));
  for(const q of ir.questions){
    if(used.has(q.id)||linked.has(q.id))continue;
    const block=textAt(q.p), rules=rulesAt(q.p);
    const spec={ids:processed.get(q.id)??[q.id],title:q.text,example:'',choices:[]};
    if(q.text.startsWith('请确认各排除条目相互独立') || q.text.startsWith('请核对逐项纳入要求') ||
       (ir.method==='trial-eligibility.v1' && /^请核对全文，确认只纳入|^人群、干预、比较和结局限制按原文保留/.test(q.text)
        && !/\d|年龄|例外|除非|except|unless/i.test(block))){
      add('note',spec);continue;
    }
    if(q.text===grouping){
      const siblings=ir.rules.filter(r=>r.id.startsWith('list_'+q.p+'_'));
      if(siblings.filter(r=>r.required).length<2){
        add('note',{...spec,title:'当前组不足两项必需条件，无需确认分组。'});continue;
      }
      add('decision',{...spec,choices:groupingChoices,sources:[q.p,...siblings.map(r=>r.p)],
        example:'请选择原文中这组条件的关系，选择后将自动更新逻辑树。'});continue;
    }
    if(q.text==='样本量阈值适用于哪些设计、组别或亚组？'){
      spec.choices=['所有研究设计均按总样本量判断','仅适用于紧邻阈值的研究设计','每个纳入分析的组都必须达标'];
    }
    if(q.text==='随访期限按个体、均值、中位数还是最短随访判断？')
      spec.choices=['按中位随访判断','按最短随访判断','按平均随访判断','按个体随访判断'];
    if(q.text==='请确认例外适用的人群及所需分层证据。'&&/混合年龄/.test(block))
      spec.choices=['混合人群须单独报告目标年龄组数据','逐篇复核'];
    if(q.text==='剂量强度不限与方案剂量须报告如何同时适用？')
      spec.choices=['剂量强度不限，但须报告剂量','逐篇复核'];
    if(draftCheck(q)&&!q.text.startsWith('模型候选已退回')&&/[:：]$/.test(block)&&!/[≥≤<>]|必须|至少|不得|must|at least/i.test(block)){
      add('note',{...spec,title:'这段是列表引导语，条件在后续条目中。'});continue;
    }
    if(rules.length&&rules.every(r=>r.stage==='cross_record')&&/并列|相同|重复|无法判定|tie|duplicate/i.test(q.text)&&!/是否.*(排除所有|硬门槛)/.test(q.text)){
      add('case',{...spec,title:q.text});continue;
    }
    const asksForEvidence=/^(?:该|这项|这篇|该篇)(?:研究|论文|文献)|^(?:does|did|has|is) (?:this|the individual) (?:study|paper)/i.test(q.text);
    if(asksForEvidence&&/是否报告|能否提取|是否提供|report|provide|extract/i.test(q.text)&&
       !/能否纳入|是否纳入|是否排除|应否|eligible|eligibility|should/i.test(q.text)&&rules.some(r=>r.required)){
      add('case',{...spec,title:q.text});continue;
    }
    if(q.text==='随访期限按个体、均值、中位数还是最短随访判断？'&&!rules.some(r=>r.field==='duration')&&!/\d+\s*(?:个?月|年|天|周|months?|years?|days?|weeks?)/i.test(block)){
      add('note',{...spec,title:'本段未规定随访时长阈值。'});continue;
    }
    if(q.text==='该比较条件对所有研究均为硬性要求吗？'&&/(?:必须|须有|要求|仅纳入|纳入比较)[^。；!?]{0,40}(?:比较|对照|参照|与)|以.{1,40}为参照标准|include[^.!?]{0,80}comparing|(?:must have|require[ds]?)\s+(?:an? |the )?(?:comparator|control)/i.test(block)){
      add('note',{...spec,title:'原文已明确要求对照或参照标准。'});continue;
    }
    if(ir.tree&&q.text==='模型逻辑树的引用、覆盖或否定方向无效，请重建逻辑关系。'){
      add('note',{...spec,title:'草稿中已有逻辑树，保存和锁定时会重新检查。'});continue;
    }
    if(q.text.startsWith('本段仍有未被引文覆盖的文字，请核对是否遗漏条件：')){
      const remainder=q.text.split('：').slice(1).join('：').replace(/^\s*\d+[.)、]\s*/,'').replace(/[\p{P}\p{S}\s]/gu,'');
      if(/^(?:(?:include|exclude|studies|reporting|either|or|and|the)|(?:研究类型|干预措施|结局指标|对照设置))*$/i.test(remainder)){
        add('note',{...spec,title:'引文之外仅余标题、连接词或标点。'});continue;
      }
      spec.title='引文之外的“'+q.text.slice(q.text.indexOf('：')+1)+'”是否还规定了筛选条件？';
      spec.example='如果遗漏条件，请说明要补哪条；若只是背景说明，可直接选择。';
      spec.choices=['只是背景说明，现有条件已完整']; 
    }else if(q.text==='请人工拆解本段，或确认它仅提供背景信息。'||q.text==='本段没有对应规则，请补录或说明本段用途。'){
      spec.title='这段话应当用来决定论文去留，还是只记录研究信息？';
      spec.example='选择后自动同步条件方向和逻辑树。';
      spec.choices=direction(source.blocks[q.p])==='context'?['用作纳入条件','用作排除条件','仅作背景或后续提取']:['用作筛选条件','仅作背景或后续提取'];
    }else if(q.text==='该比较条件对所有研究均为硬性要求吗？'){
      spec.title='没有本段所列对照的研究，其他条件都合格时，可以纳入吗？';
      spec.choices=['可以，比较仅用于后续分析','不可以，纳入必须具备该比较'];
    }else if(q.text.startsWith('模型候选已退回')){
      spec.title='本段有没有一条必须补进草稿的条件？';
      spec.example='系统未能可靠读取一条候选条件。请核对下方原句，填写缺少的要求，或说明现有规则已覆盖。';
    }
    // Unknown and newly introduced ambiguities always remain actionable.
    if(!spec.choices.length){
      const measure=rules.find(r=>r.field==='count'||r.field==='duration');
      if(measure?.field==='count'&&/样本量|sample size/i.test(q.text)){
        spec.example='如果全研究人数达到原文门槛，但其中一个分析组人数不足，是否仍然合格？';
        spec.choices=['按整项研究的总人数判断','每个纳入分析的组都必须达标'];
        if(/设计|队列|design/i.test(q.text))spec.choices=[]; // A denominator alone cannot settle design scope.
      }else if(measure?.field==='duration'&&/中位|最短|median|minimum/i.test(q.text)){
        spec.example='如果中位随访达到原文要求，但部分参与者随访较短，该研究是否合格？';
        spec.choices=['按中位随访判断','按最短随访判断','仅评价随访达标且可单独提取的参与者'];
      }
    }
    add('decision',spec);
  }
  return cards;
}
