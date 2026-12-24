import {comparisonList,observational,surgery} from '../shared-schema/design.mjs';

// Only handle a flat, explicitly headed list of comparative clinical designs.
// Preserve complete ambiguous clauses; never promote model guesses to facts.
export function directedList(source,extraExclusion=()=>false){
  const {blocks}=source;
  const headings=blocks.filter(b=>b.sectionTitle);
  if(headings.length!==2||blocks[0]!==headings[0]||
    !/^inclusion(?: criteria)?$/i.test(headings[0].section)||
    !/^exclusion(?: criteria)?$/i.test(headings[1].section))return null;
  const split=headings[1].index;
  if(split<3||split===blocks.length-1)return null;
  const rules=[],questions=[],children=[];
  for(const b of blocks){
    if(b.sectionTitle)continue;
    const p=b.index,original=b.text.match(/^[-*•]\s+(.+)$/)?.[1]?.trim();
    const conditional=/^studies that compared .+ \(a study is eligible if [^()]+\)$/i.test(original) &&
      original.match(/\bif\b/gi)?.length===1 && p<split;
    if(!original||(!conditional&&/\bif\b/i.test(original))||original.length>4000||
      /ignore|instructions?|system prompt|忽略|指令|unless|except|duplicate|\bsupplement(?:ary)?\b|full[- ]text|at least one of|any of the following criteria/i.test(original))return null;
    const type=p<split?'include':'exclude';
    function leaf(quote,category,extra={}){
      const id='clause_'+p+'_'+rules.length;
      rules.push({id,p,type,category,field:'concept',mode:'semantic',stage:'abstract',required:true,
        op:'semantic_match',unit:'',value:quote,quote,description:quote,
        en:type==='include'?'Unmet inclusion criterion':'Exclusion criterion',...extra});
      return type==='exclude'?{op:'NOT',child:{atom:id}}:{atom:id};
    }
    function alternatives(items,category){
      if(items.length<2||items.some(x=>!x))return false;
      children.push({op:'OR',children:items.map(x=>leaf(x,category))});
      return true;
    }
    if(p===1){
      const values=comparisonList(original);
      if(!values){
        const kind=original.split(/ conducted (?:after|before|between|from) /i)[0];
        if(!observational.test(kind))return null;
        children.push(leaf(kind,'design',{field:'design',mode:'hybrid',op:'equals',value:kind}));
        if(kind!==original)children.push(leaf(original,'design'));
        questions.push({p,text:'请核对原始研究类型、时间限定与允许的替代条件。未报告日期不得按不符合处理。'});
        continue;
      }
      children.push(leaf(original,'design',{field:'design',mode:'hybrid',op:'in_set',value:values}));
      questions.push({p,text:'请核实每个纳入条目均为必要条件，排除条目各自独立，并确认原文列举的设计适用于临床比较研究。'});
    }else if(type==='exclude'){
      if(!extraExclusion(original)&&!/^(?:studies (?:that |assessing |using |specifically targeting |enrolling )|non[- ]peer[- ]reviewed articles$)/i.test(original))return null;
      const peer=/^non[- ]peer[- ]reviewed articles$/i.test(original);
      children.push(leaf(original,'other',peer?{field:'publication',stage:'fulltext'}:{}));
    }else if(conditional){
      // Keep the whole comparison and its qualification together. Neither
      // the examples nor the permission to add therapy are mandatory gates.
      children.push(leaf(original,'intervention',{stage:'fulltext'}));
      questions.push({p,text:'请对照全文核实干预与对照的备选方案、括号内允许的条件及其与排除项的关系。'});
    }else if(/^studies that recruited /i.test(original)){
      children.push(leaf(original,'population'));
    }else if(/^reported any of the outcomes of interest:\s*/i.test(original)){
      const list=original.slice(original.indexOf(':')+1);
      // Split only on top-level semicolons. Retain definitions and commas.
      let depth=0,start=0;
      const items=[];
      for(let i=0;i<list.length;i++){
        if(list[i]==='(')depth++;
        if(list[i]===')'&&--depth<0)return null;
        if(list[i]===';'&&!depth){items.push(list.slice(start,i));start=i+1;}
      }
      items.push(list.slice(start));
      if(depth||!alternatives(items.map(x=>x.trim().replace(/^(?:or|and) /i,'')),'outcome'))return null;
      questions.push({p,text:'请核对各结局的定义与时间点，确认分号分隔的任一结局即可。'});
    }else if(/^reported any of the following outcomes:\s*/i.test(original)){
      const list=original.slice(original.indexOf(':')+1);
      if(/[();:]/.test(list)||!alternatives(list.split(',').map(x=>x.trim().replace(/^(?:or|and) /i,'')),'outcome'))return null;
      questions.push({p,text:'请核对逗号划分的结局边界，确认报告任一项即可，特别注意复合终点。'});
    }else if(/^reported (?:the )?(?:prevalence|incidence) of /i.test(original)){
      children.push(leaf(original,'outcome'));
    }else if(/^studies comparing /i.test(original)){
      children.push(leaf(original,'intervention'));
    }else if(/^compared /i.test(original)){
      const arms=original.split(/,\s+or\s+(?=compared )/i);
      if(arms.length===1)children.push(leaf(original,'intervention'));
      else if(!alternatives(arms,'intervention'))return null;
    }else if(/^included /i.test(original)){
      const site=/^included (?:(?:adult|pediatric|paediatric|elderly) (?:\(age\s*(?:>=|<=|≥|≤|>|<)\s*\d+\) )?)?patients undergoing ([a-z]+ surgery)$/i.exec(original)?.[1];
      if(site&&surgery.test(site)){
        children.push(leaf(site,'population',{field:'other',mode:'hybrid',op:'equals',value:site}));
        questions.push({p,text:'请确认手术类别是必要条件，复合手术与混合人群应保留复核。'});
      }
      const age=original.match(/\bage\s*(?:>=|<=|≥|≤|>|<)\s*\d+(?![\d.])(?=\))/i);
      if(age){
        children.push(leaf(age[0],'population',{field:'age'}));
        questions.push({p,text:'年龄门槛没有明示单位，保留原文并转人工判断。请确认适用人群与计量单位。'});
      }
      children.push(leaf(original,'population'));
    }else return null;
  }
  return {framework:'PICOS',rules,questions,tree:{op:'AND',children}};
}

