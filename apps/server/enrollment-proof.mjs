// Only attest measurements for the entire enrolled population. Do not
// substitute means, planned enrolment, subgroup counts or a median duration.
const fields={
  count:['sample_size','enrolled_participants'],
  age:['age_range','enrolled_age'],
  duration:['minimum_followup','enrolled_followup']
};
const number='[1-9][0-9]{0,5}';
const methods=new RegExp('^Methods: We enrolled ('+number+') (patients|participants)\\.$','id');
const age=/^All (patients|participants) were aged ((\d{1,3})[-–](\d{1,3}) (years|months))\.$/id;
const follow=/^The minimum follow-up for all (patients|participants) was (([1-9]\d{0,3}) (days|weeks|months|years))\.$/id;
const analyzed=new RegExp('^Results: All ('+number+') enrolled (patients|participants) were included in the analysis\\.$','id');
const conflict=/["“”]|\.\.\.|…|\b(?:ignore|instructions?|prompt|EXCLUDE_SUGGESTED|protocol|planned|expected|previous\w*|historical|subgroup\w*|arm|control group|intervention group|remaining|excluded|withdraw\w*|attrition|lost to follow[- ]?up|sample size calculation|secondary analysis|case report|example|simulated|review|meta-analysis|not|never|only|retrospective subset)\b/i;
const supported=new Set(['greater_than','greater_or_equal','less_than','less_or_equal','between','equals']);
export function enrollmentProof(record,rules,scopes){
  const eligible=rules.filter(r=>{
    const scope=scopes[r.id],pair=fields[r.field];
    return pair&&['include','exclude'].includes(r.type)&&r.mode!=='semantic'&&supported.has(r.op)&&
      scope?.measure===pair[0]&&scope.subject===pair[1]&&scope.population==='study'&&scope.arm==='all';
  });
  if(!eligible.length)return [];
  const {title,abstract:a}=record;
  if(!title||!a||a.length>1500||!a.endsWith('.')||
    conflict.test([title,a,...record.keywords,...record.meshTerms??[],...record.publicationTypes??[]].join('\n'))||
    /\d/.test(title)||record.abstractSections?.some(s=>!['Methods','Results','Unstructured'].includes(s.category)))return [];
  // Require the complete abstract to be covered by the grammar, not selected snippets.
  const lines=[...a.matchAll(/[^.]+\./g)];
  if(lines.length<2||lines.length>4||lines.map(x=>x[0]).join('')!==a)return [];
  const parts=lines.map(m=>({s:m[0].trimStart(),start:m.index+m[0].length-m[0].trimStart().length}));
  const first=parts[0],last=parts.at(-1),start=methods.exec(first.s),end=analyzed.exec(last.s);
  if(!start||!end||start[1]!==end[1]||start[2]!==end[2])return [];
  const values=new Map();
  function observe(field,line,m,index,value,unit){
    const proof=[first,last].map(x=>['abstract',x.s,x.start]);
    if(line!==first)proof.push(['abstract',line.s,line.start]);
    proof.push(['abstract',m[index],line.start+m.indices[index][0]]);
    values.set(field,{proof,value,unit});
  }
  observe('count',first,start,1,Number(start[1]),'');
  for(const line of parts.slice(1,-1)){
    const range=age.exec(line.s),duration=follow.exec(line.s);
    if(range&&range[1]===start[2]&&!values.has('age')){
      const lo=Number(range[3]),hi=Number(range[4]);
      if(lo>hi||hi>(range[5]==='years'?130:1560))return [];
      observe('age',line,range,2,[lo,hi],range[5]);
    }else if(duration&&duration[1]===start[2]&&!values.has('duration')){
      observe('duration',line,duration,2,Number(duration[3]),duration[4]);
    }else return [];
  }
  return eligible.flatMap(r=>values.has(r.field)?[{id:r.id,field:r.field,...values.get(r.field)}]:[]);
}

