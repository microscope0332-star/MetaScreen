import {contextualWitness,exclusionVeto} from './initial-semantic.mjs';
import {sourceLines} from '../../packages/llm-adapter/panel-screen.mjs';
import {initialPanel} from './initial-panel.mjs';
import {verifyDomain,eligibleOutcome,borrowed,warning} from './initial-witness.mjs';

// Opt-in interpretation recorded separately from the signed source document.
// Derive the minimum from the project and give it its own AND gate.
export function priorityPlan(version,base){
 if(!base||version.status!=='locked')return;
 const count=base.sets.D.filter(r=>r.category==='sample');
 const n=count[0]?.value;
 if(count.length!==1||count[0].field!=='count'||count[0].op!=='greater_or_equal'||
   !Number.isSafeInteger(n)||n<2||!/混合年龄人群未单独报告儿童数据|mixed ages? without separate/i.test(base.clauses.P))return;
 const sets={...base.sets,D:base.sets.D.filter(r=>r.category!=='sample'),N:count};
 const keys=Object.keys(sets);
 const ids=Object.fromEntries(keys.map(k=>[k,sets[k].map(r=>r.id)]));
 const blocks=[],groups={},clauses={...base.clauses};
 const confirmation='项目初筛确认：所有研究设计均要求研究总人数 ≥ '+n+'，不以单组或事件数代替。';
 for(const k of keys){
  const texts=[...new Set(sets[k].map(r=>r.quote))];
  if(k==='N')texts.push(confirmation);
  groups[k]=texts.map(text=>blocks.push({text})-1);
 }
 clauses.N=confirmation;
 clauses.P+='；混龄且题摘未单报儿童结果可排除，年龄仅有中位数不算混龄。';
 const panel=initialPanel({groups,required:keys,blocks,sourceVersion:version.id});
 return {...base,sets,clauses,ids,panel,minimumCount:n,confirmation};
}

const normalize=s=>s.replace(/\s+/gu,' ').replace(/[‐‑–—]/g,'-');
const child=/\b(?:p[ae]+diatric|children|infants?|adolescents?|childhood|child|juvenile|youth)\b|儿童|青少年/i;
const separate=/\b(?:p[ae]+diatric|children|adolescents?|younger|aged? (?:under|below|<)|under (?:18|21)|≤\s*21|0[- ]21|age.group|age.stratif|subgroups?|stratified by age|separately|according to age|age.specific)\b|分层|分组|儿童组|分别报告/i;
const patients=/\b(?:patients?|subjects?|recipients?|individuals?|participants?|children|boys?|girls?|adults?|infants?)\b|患者|病例|受者|患儿/i;
const offAge=/donors? (?:were |with |had )?(?:a )?(?:median )?age|age (?:at|of) (?:assessment|diagnosis|onset|follow.up|survey|evaluation|testing|last)|at (?:last )?follow.up|survivors aged|age when|age of donors|months? (?:old|of age)|age at (?:puberty|menarche)|随访时|供者年龄|诊断时/i;
const ageRange=/(?:\bages?\b|\baged\b|年龄).{0,55}?(?:range[ ,:(=]*|(?:years?|yrs?)\s*\(\s*|(?:ages?|aged|年龄)[ ,:(=]*|from )(\d{1,3}(?:\.\d+)?)\s*(?:-|to|至|~)\s*(\d{1,3}(?:\.\d+)?)(?=\s*(?:years?|yrs?|岁|[(),;.]|$))/i;
const directRange=/(?:\baged?|\bages|年龄)[ ,:(=]*(\d{1,3}(?:\.\d+)?)\s*(?:-|to|至|~)\s*(\d{1,3}(?:\.\d+)?)\s*(?:years?|yrs?|岁)/i;
const total=/\b(\d+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\s+(?:(?:consecutive|eligible|adult|p[ae]+diatric|young|evaluable|transplanted|study|male|female|high.risk|unrelated|of our)\s+){0,3}(?:patients|recipients|subjects|participants|boys|girls|infants|children|adults|individuals)\b|(\d+)\s*例(?:患者|患儿|受者)?/ig;
const cohort=/\b(?:this report describes|(?:materials? and )?methods: (?:one|two|three|four|five|six|seven|eight|nine|\d+)|we (?:retrospectively |prospectively )?(?:studied|enrolled|included|analy[sz]ed|treated|evaluated|reviewed|investigated|describe|report|present|assessed|examined)|a total of|all \d+|our (?:series|cohort)|consecutive|patients and methods|study (?:included|enrolled)|cohort of|retrospective (?:study|analysis|cohort) of)\b|共纳入|回顾性分析|共计/i;
const subgroup=/\b(?:of (?:the |these |those )?\d+|among|subset|subgroup|remaining|developed|died|relapsed|complication|responders|including|randomi[sz]ed to|in each|arm [ab]|controls?|cases? and|respectively|additional patients|others|another|per group|each group|who developed|excluded|lost to follow|survivors? of|were selected from)\b|亚组|其中|对照组|分别|发生|死亡/i;
const names='zero one two three four five six seven eight nine ten eleven twelve'.split(' ');
function counts(line){
 return [...line.matchAll(total)].map(m=>Number(m[1]??m[2])||names.indexOf(m[1]?.toLowerCase()));
}
const act=/\b(?:underwent|received|were (?:enrolled|studied|treated|included|evaluated|analy[sz]ed)|are reported|were transplanted)\b|接受|入组/;
const neg=/\b(?:no (?:adults?|adult patients|children|cases)|excluded|without|not|none of|only a subset|may be|hypothetical|non.adult|in contrast to)\b|未纳入|排除|并非/i;
function context(record){
 const lines=sourceLines(record).map(x=>normalize(x.text));
 const all=lines.join(' ');
 return {lines,all,valid:lines.length<=101&&!warning.test(all.replace(/\bresponse to\b/ig,'treatment response'))&&!/^(?:a |our |authors?['’]? )?response to\b|in response to (?:the|your) (?:letter|comment|article)/i.test(all)};
}
function proof(key,reason,indices,broad=false){
 return {key,reason,indices:[...new Set([0,...indices])],broad,support:false};
}
function sizeWitness(ctx,plan,indices,positive){
 const {lines,all}=ctx;
 if(/\b(?:randomi[sz]ed into|versus|two (?:arms|groups|cohorts)|controls?|additional (?:patients|subjects)|another (?:group|cohort)|and \d+ (?:patients|children)|combined cohorts)\b/i.test(all.replace(/graft.versus.host/gi,'')))return;
 const totals=lines.flatMap(counts);
 for(const i of indices){
  const s=lines[i],values=counts(s);
  if(!s||borrowed.test(s)||subgroup.test(s)||neg.test(s)||values.length!==1)continue;
  if(/\b(?:group [ab12]|of (?:our|all|these|those|the) (?:patients|children|recipients)|out of|healthy (?:subjects|volunteers)|in addition|more than|at least|fewer than|[0-9]+ (?:and|or) [0-9]+ (?:patients|children)|donors? (?:aged|were))\b|\d+\s*\/\s*\d+\s*(?:patients|children)|(?:大于|至少|超过|余|其中)\s*\d+例/i.test(s))continue;
  const n=values[0];
  if(/\d[,\.]\d+\s+(?:patients|children|recipients)|(?:twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)[- ]/i.test(s))continue;
  if(n<=0||positive!==(n>=plan.minimumCount))continue;
  if(!positive&&(totals.some(m=>m>n)||lines.some(t=>t!==s&&cohort.test(t)&&counts(t).some(m=>m!==n))||/\b(?:n\s*=\s*\d{2,}|hundred|thousand|[a-z]+-(?:one|two|three|four|five|six|seven|eight|nine) patients)\b/i.test(all)))continue;
  const part=s.match(/^(?:methods: )?(?:\d+|one|two|three|four|five|six|seven|eight|nine) (?:children|patients|recipients)\b.{0,85}were diagnosed with/i);
  const strata=[...s.matchAll(/\bn\s*=\s*(\d+)/ig)].map(m=>Number(m[1]));
  const diagnosticTotal=part&&strata.length>=2&&strata.reduce((sum,v)=>sum+v,0)===n;
  if(diagnosticTotal)return {...proof('N','诊断分层人数合计 '+n+' 例'+(positive?'，达到':'，低于')+'研究样本下限 '+plan.minimumCount+' 例',[i]),support:positive};
  if(/\b(?:results|conclusion):/i.test(s)&&!cohort.test(s))continue;
  if(!cohort.test(s)&&!(i===0&&/series of|report of|study of|experience (?:with|in)/i.test(s))&&
    !(act.test(s)&&/^(?:(?:methods|patients|subjects|results|patients and methods)[:. ]+)?(?:\d+|one|two|three|four|five|six|seven|eight|nine)\b/i.test(s)))continue;
  return {...proof('N','研究总样本 '+n+' 例'+(positive?'，达到':'，低于')+'各设计统一下限 '+plan.minimumCount+' 例',[i]),support:positive};
 }
}
function ageWitness(ctx,indices,local){
 const {lines,all}=ctx;
 const explicitSeparate=separate.test(all);
 if(lines.some(s=>{const m=directRange.exec(s);return m&&Number(m[2])<=21;}))return;
 if(explicitSeparate||child.test(all)||/age\s*(?:≤|<)|\b(?:younger|minor|aged under|peds)\b|未成年/i.test(all))return;
 for(const i of indices){
  const s=lines[i];
  if(borrowed.test(s)||offAge.test(s)||neg.test(s)||/age.{0,60}(?:months|days|weeks)|donor age|at the time of (?:analysis|survey)|age at study/i.test(s))continue;
  const m=ageRange.exec(s)??directRange.exec(s);
  if(m&&Number(m[1])<=Number(m[2])&&Number(m[2])<=120&&Number(m[2])>=22&&
    (patients.test(s)||/age at (?:transplant|hsct|hct|bmt)|移植年龄/i.test(s)||(!local&&patients.test(all)&&/median age|age range/i.test(s)))){
   if(Number(m[1])>=22)return proof('P','本研究年龄范围 '+m[1]+'–'+m[2]+' 岁，均在目标年龄外',[i]);
   if(!local||/age at (?:transplant|hsct|hct|bmt)|(?:patients|recipients) (?:were )?aged|移植年龄/i.test(s))
     return proof('P','混合年龄 '+m[1]+'–'+m[2]+' 岁，题摘未单报儿童数据',[i],true);
  }
  if(/\b(?:adult (?:patients|recipients|subjects|population|cohort|participants)|in adults\b|of adults with|adults (?:undergoing|who|receiving|with)|adults only)\b|成年患者|成人受者/i.test(s)&&
    (i===0||cohort.test(s)||act.test(s)||!local&&/study|analysis|trial|enrolled|investigat|assessed|transplant/i.test(s))&&
    !/adult (?:donor|stem cell)|adult survivors of|young adults?|childhood|transition|adult donors?|donors? (?:were )?adults?|adult onset|adult.onset|survivors of childhood/i.test(all))
    return proof('P','题摘明确研究成人，未列独立儿童结果',[i],true);
 }
}
export function localLabels(record,plan,ninth=false){
 const ctx=context(record);
 if(!ctx.valid||!plan.minimumCount)return;
 const ix=ctx.lines.map((_,i)=>i);
 const title=ctx.lines[0];
 if(/systematic (?:literature )?review|meta.analysis|\bcase report\b/i.test(title)){
  const w=verifyDomain(record,plan,'D',[0,0]);
  if(w)return {...w,key:'D',support:false};
 }
 if(ninth)return sizeWitness(ctx,plan,ix,false)??ageWitness(ctx,ix,true);
 if(!exclusionVeto(ctx,'N')){
  const sample=sizeWitness(ctx,plan,ix,false);
  if(sample)return sample;
 }
 if(!exclusionVeto(ctx,'P'))return ageWitness(ctx,ix,true);
}

// A different outcome must have positive evidence of its own. Link the
// title or objective to an actual measured endpoint, and scan the entire
// abstract for alternatives, late effects or an incompletely listed endpoint.
const possibleOutcome=/chronic.{0,40}(?:graft|gvh)|chronic.{0,20}host|c-gvhd|\bgvhd\b|(?:late|long.term) (?:effects?|toxicit|complicat)|second.{0,30}(?:cancer|malignan|tumou?r|neoplasm)|subsequent malignan|hepatic (?:failure|injury|toxicity)|liver (?:injury|disease)|vision|ophthalm|cognitive|cerebral|neuro|central nervous|reproductive|sexual|sperm|amenorr|hypogonad|puberty|pubertal|hormon|pituitary|height|short stature|other (?:outcomes?|complications?|endpoints?)|including but not limited|among others|multiple (?:outcomes?|endpoints?)|secondary (?:outcome|endpoint)|spectrum of/i;
const intent=/aim|objective|purpose|we (?:examined|investigated|evaluated|assessed|studied|analy[sz]ed|compared|determined)|this (?:study|trial)|primary (?:endpoint|outcome)|were (?:studied|evaluated|assessed|analy[sz]ed)|investigat|目的|探讨/i;
const result=/\b(?:results?|observed|reported|occurred|significantly|higher|lower|associated|incidence|increased|decreased|improved|found|died|reduced|risk|rates?|correlated|predicted|achieved|recovered|failure)\b|\d\s*%|结果|发生率/i;
const endpoints=[
 [/costs?|resource utilization|hospitalization|outpatient|hospital stay|inpatient|length of stay/i,'资源利用及住院情况'],
 [/response rate|complete remission|partial response|treatment response|remission rate/i,'缓解或治疗应答'],
 [/quality of life|health.related quality|qol|hrqol/i,'生活质量'],
 [/bone mineral density|osteonecrosis|avascular necrosis/i,'骨骼结局'],
 [/\b(?:overall survival|disease.free survival|event.free survival|progression.free survival|survival rate|mortality|relapse|relapses|relapsed|relapse.free|leukemia.free survival|OS|DFS|EFS|PFS|TRM|NRM|RFS|LFS)\b/i,'生存、复发或死亡'],
 [/engraftment|chimerism|graft (?:failure|rejection)|(?:ha?ematological|neutrophil|platelet|ha?ematopoietic) recovery/i,'植入或嵌合'],
 [/acute graft.versus.host|\baGVHD\b|acute GVHD/i,'急性移植物抗宿主病'],
 [/pharmacokinet|clearance|concentration|bioavailabilit|\bAUC\b|target exposure/i,'药代动力学'],
 [/mucositis|stomatitis|saliva(?:ry)?|dental|periodontal/i,'口腔并发症'],
 [/infection|microbiome|bacteremia|cytomegalovirus|reactivation|viremia|adenovirus|fungal|\bCMV\b/i,'感染'],
 [/ha?emorrhagic cystitis|renal|kidney|creatinine|nephrotox|\baki\b/i,'泌尿系统结局'],
 [/pulmonary|lung function|respiratory|bronchiolitis/i,'肺部结局'],
 [/immune reconstitution|t.cell recovery|lymphocyte recovery/i,'免疫重建'],
 [/echocardiogra|cardiomyopathy|cardiac|heart failure|ventricular/i,'心脏结局'],
 [/iron overload|ferritin/i,'铁负荷']
];
function otherEndpoint(ctx,cited){
 const {lines,all}=ctx;
 if(!lines[1]||eligibleOutcome.test(all)||possibleOutcome.test(all.replace(/acute gvhd/ig,'aGVHD')))return;
 const idx=lines.map((_,i)=>i).filter(i=>i&&!borrowed.test(lines[i]));
 for(const [topic,name] of endpoints){
  const objective=idx.find(i=>intent.test(lines[i])&&topic.test(lines[i]))??(topic.test(lines[0])?0:-1);
  const reported=idx.find(i=>i>objective&&result.test(lines[i])&&topic.test(lines[i])&&!/planned|will (?:be|report)|historical|previously/i.test(lines[i]));
  if(objective<0||reported===undefined||!cited.every(i=>topic.test(lines[i])||i>reported&&topic.test(lines[0])&&/this (?:adverse )?(?:effect|event|toxicity|complication)|these findings/i.test(lines[i]))||
     !cited.some(i=>i===objective||i===reported||result.test(lines[i])))continue;
  if(!topic.test(lines[0])&&!/primary (?:endpoint|outcome)|only (?:endpoint|outcome)|study (?:aimed|evaluated)|our aim|objective|purpose|we (?:investigated|assessed|evaluated|studied|examined)/i.test(lines[objective]))continue;
  return proof('O','题摘的研究主题与实测结果为'+name+'，不符指定并发症',[...cited,objective,reported],true);
 }
}
// Recognize a new subject only when it is named in the title, the
// objective and quantified results. Transplant and therapy words do not
// identify an endpoint. Every proposed line must support the same subject.
function linkedEndpoint(ctx,cited){
 const {lines,all}=ctx;
 if(!lines[1]||eligibleOutcome.test(all)||possibleOutcome.test(all)||/complications|toxicities|late effects|adverse events|long.term outcomes|morbidity/i.test(all))return;
 const words=s=>new Set((s.toLowerCase().match(/[a-z]{6,}/g)??[]).filter(v=>
   !/patient|transplan|pediatric|paediatric|children|adolescent|recipien|allogene|autolog|infant|hematop|haematop|marrow|umbilical|unrelated|identical|haploid|disease|therapy|treat|survivor|clinical|diagnos|outcome|condition|preparat|medicat|dosage|regimen|administr|cyclophosphamide|busulf|treosulf|irradiation|leuk|lymph|anemia|anaemia|myel|neuro|cancer|malignan|syndrome|tumour|chronic|malignant|prognos|efficacy|safety|therapeutic|experience|factor|cohort|associated|observed|random|retrospect|prospect|compar|investigat|analysis|assess|follow|higher|associat|result|primary|response|effects|increased|during|before|without|undergoing|between|months|significan|survival|improved|intensity|intraven|reports?|relation|controlled|related|versus|severe|prevention|different|development|evaluation|following|treatment/.test(v)));
 const tokens=lines.map(words);
 for(const word of tokens[0]){
  if(!cited.every(i=>tokens[i].has(word)))continue;
  const goal=lines.findIndex((s,i)=>i>0&&!borrowed.test(s)&&intent.test(s)&&tokens[i].has(word));
  if(goal<1)continue;
  const outcome=lines.findIndex((s,i)=>i>goal&&!borrowed.test(s)&&!neg.test(s)&&tokens[i].has(word)&&result.test(s)&&/\d+(?:\.\d+)?\s*(?:%|patients|cases)|p\s*[<=>]/i.test(s));
  if(outcome>goal&&cited.some(i=>i===outcome||i===goal))return proof('O','题名、研究目的及定量结果共同指向其他主题（'+word+'）',[...cited,goal,outcome],true);
 }
}
function comparison(ctx,cited){
 const {lines,all}=ctx;
 const cleaned=all.replace(/graft[ -]versus[ -]host/gi,'GVHD');
 if(/randomi[sz]|(?:different|multiple|various|alternative|two|other) (?:conditioning|regimens?|doses?|levels)|compar\w*.{0,45}(?:regimens?|doses?)|dose.{0,35}(?:groups?|timing|adjust|relationship|variation|response|escalat|intensit|pharmacokinetic|compar)|pharmacokinet|stratifi|subgroup|targeted|range|timing|with or without|\b(?:vs|versus|either|arms?)\b|intensity groups|more than one|varied|variable|exposure/i.test(cleaned))return;
 const fixed=lines.findIndex((s,i)=>i&&!borrowed.test(s)&&!neg.test(s)&&
   /(?:all (?:\w+ )?(?:patients|children|recipients)|every (?:patient|subject)|entire cohort|same (?:conditioning|preparative)|uniform (?:conditioning|preparative)).{0,165}(?:conditioning|regimen|busulfan|tbi|total.body irradiation)/i.test(s)&&
   /(?:received|given|conditioned|underwent|identical|same|uniform)/i.test(s)&&
   /\d+\s*(?:mg\/(?:kg|m)|c?gy\b)/i.test(s));
 const uniform=lines.findIndex((s,i)=>i&&!borrowed.test(s)&&!neg.test(s)&&/\b(?:same|uniform|identical|single) (?:myeloablative |reduced.intensity )?(?:conditioning|preparative) (?:regimen|protocol|schedule)\b/i.test(s)&&
    /all (?:patients|subjects|recipients|children)|each (?:patient|subject)|entire cohort|both groups|uniform dose/i.test(s));
 if(uniform>0&&cited.every(i=>i===uniform||/uniform|same|regimen|conditioning|single.arm/i.test(lines[i])))
  return proof('C','作者明确说明研究各组使用相同预处理，未形成目标对照',[uniform,...cited],true);
 if(fixed>0&&cited.every(i=>i===fixed||/received|uniform|same|conditioning|regimen|dose/i.test(lines[i])))
  return proof('C','全组固定预处理，题摘未形成方案、剂量或时机比较',[fixed,...cited],true);
}
// Evidence is attached to study roles. A reader may point at the topic in
// the title and another at the corresponding participants in Methods.
function studyRoles(ctx,key,cited,plan){
 const {lines,all}=ctx;
 const title=lines[0], real=lines.map((_,i)=>i).filter(i=>i>0&&!borrowed.test(lines[i]));
 const find=rx=>real.find(i=>rx.test(lines[i])&&!neg.test(lines[i]));
 const anchor=i=>cited.includes(i)||cited.includes(0)&&cited.every(j=>j===0||j===i);
 const linked=(i,rx)=>anchor(i)&&cited.every(j=>j===i||rx.test(lines[j]));
 if(key==='N'){
  const sizes=counts(title);
  const cases=/\b(one|two|three|four|five|six|seven|eight|nine|\d+) (?:clinical )?cases?\b/i.exec(title);
  if(cases&&/report of|case series|series of|cases? and (?:a )?(?:review|study) of the literature/i.test(title)&&
     !/case.control|patients and controls|other cases|cases of (?:relapse|death|infection)|additional cases|consecutive transplants|we enrolled|prospective cohort|retrospective cohort/i.test(all)){
   const n=Number(cases[1])||names.indexOf(cases[1].toLowerCase());
   const subjects=real.filter(i=>/\b(?:boy|girl|infant|woman|man|sister|brother|male patient|female patient)\b/i.test(lines[i])&&/\byear.old|month.old|\bage[ds]? \d+/i.test(lines[i]));
   if(n>0&&n<plan.minimumCount&&subjects.length===n&&cited.includes(0)&&cited.every(j=>j===0||subjects.includes(j))&&
      !lines.flatMap(counts).some(m=>m>n))
    return proof('N','题名及逐例描述证实 '+n+' 例，低于统一下限 '+plan.minimumCount,[...cited,...subjects]);
  }
  if(sizes.length===1&&sizes[0]>0&&sizes[0]<plan.minimumCount&&
    /\b(?:in|of|for|among|with)\s+(?:\d+|one|two|three|four|five|six|seven|eight|nine)\s+(?:consecutive |adult |pediatric )?(?:children|patients|recipients|infants|subjects)\b/i.test(title)&&
    !subgroup.test(title)&&!neg.test(title)&&!lines.flatMap(counts).some(n=>n>sizes[0])&&
    !/\bcontrols?\b|case.control|compared (?:with|to)|other patients|another group|randomi[sz]|additional (?:patients|cases)|subgroup|out of|[≥>]\s*\d+|\bn\s*=\s*\d{2,}|healthy volunteers/i.test(all)){
   const i=real.find(i=>counts(lines[i]).length===1&&counts(lines[i])[0]===sizes[0]&&
     !subgroup.test(lines[i].replace(/\b\d+ of \d+ (?:hla )?(?:antigens|loci|alleles)\b/ig,''))&&!neg.test(lines[i])&&
     /retrospective|prospective|methods?:|underwent|treated|received|enrolled|included|analy[sz]ed/i.test(lines[i]));
   if(i&&cited.every(j=>j===0||j===i))
    return proof('N','题名与方法均证实研究总人数为 '+sizes[0]+'，低于统一下限 '+plan.minimumCount,[...cited,i]);
  }
 }
 if(key==='D'){
  const primary=/\b(?:our (?:trial|cohort|patients|series)|we (?:enrolled|randomi[sz]ed|allocated|retrospectively|recruited)|case series|chart review|review of (?:records|charts)|retrospective review|medical records|original (?:study|research|data)|we also report|our (?:own )?data|we compared)\b/i;
  if(/综述|\breview/i.test(plan.clauses.D)&&!primary.test(all)){
   const i=find(/\b(?:this (?:paper|report|review|article) (?:reviews|summari[sz]es|discusses) (?:the (?:current |existing |published |available )?(?:literature|evidence|treatment strategies|approaches|developments|advances)|previous studies)|this review (?:discusses|describes|outlines|addresses|covers|focuses)|in this review we)\b/i);
   if(i&&anchor(i)&&!/\b(?:we studied|case of|\d+ (?:patients|children) (?:were|underwent)|cohort of|original analysis|prospective study of)\b/i.test(all))
    return proof('D','作者明确说明文章综述既有研究或治疗策略',[...cited,i]);
  }
  if(/个案|病例报告|case report/i.test(plan.clauses.D)&&
    !/case series|another patient|two (?:patients|cases)|second (?:patient|case)|controls?|our cohort|siblings?|twins|additional cases|participants|case.control|one of (?:the|our)|\b\d+ (?:patients|children|cases)|we enrolled|series of/i.test(all.replace(/matched sibling|sibling donor/gi,''))){
   const one=/\b(?:in|for|of|we (?:report|describe|present)|the case of|managing) (?:a|an) (?:[a-zA-Z0-9()-]+ ){0,7}(?:patient|infant|girl|boy|adolescent|child|man|woman|neonate)\b/i;
   const i=find(/\b(?:we (?:report(?:ed)?|describe[ds]?|present(?:ed)?)|this report (?:describes|reviews)|the case of|here we (?:describe|report))\b.{0,145}\b(?:a|an) (?:[a-zA-Z0-9()-]+ ){0,7}(?:patient|infant|girl|boy|adolescent|child|man|woman|neonate)\b/i);
   if(i&&linked(i,one)&&one.test(lines[i])&&
     (one.test(title)||/\b(?:the patient|he |she |the child|the boy|the girl|the case of|his |her )/i.test(all)))
    return proof('D','作者自述单名患者的诊疗经历，符合个案报告',[...cited,i]);
  }
 }
 if(key==='P'){
  const mix=/\b\d+\s+(?:children|p[ae]+diatric patients|adolescents)\s+(?:and|vs\.?)\s+\d+\s+adults?\b/i;
  const i=real.find(i=>mix.test(lines[i])&&patients.test(lines[i])&&!neg.test(lines[i]));
  if(i&&anchor(i)&&!offAge.test(lines[i])&&!separate.test(lines.filter((_,j)=>j!==i).join(' '))&&
    !/children.{0,40}(?:versus|vs\.?|compared)|age.group|(?:child(?:ren)?|adults?|younger).{0,45}respectively|separate|stratif|younger|by age|aged? (?:under|below)|in children|pediatric (?:outcomes|results)/i.test(all)&&
    !child.test(lines[i].replace(mix,''))&&/overall|entire cohort|all (?:evaluable )?patients/i.test(all))
    return proof('P','同时列出儿童和成人例数，题摘报告合并结果且未单列儿童数据',[...cited,i],true);
  if(cited.includes(0)&&/\b(?:in|of|for) adult (?!onset|donors?|stem|survivors?|cells?)(?:[a-z-]+ ){0,4}(?:leuka?emia|lymphoma|myeloma|patients|recipients)\b/i.test(title)&&
     !/young adults?|adolescent|p[ae]+diatric|child|infant|age.range|aged?\b|under 2[12]|≤\s*21|subgroup/i.test(all)&&!neg.test(title)&&
     cited.every(j=>j===0||/\badults?\b/i.test(lines[j])))return proof('P','题名将研究对象限定为成人，题摘无儿童分组结果',cited,true);
 }
}
export function priorityWitness(record,plan,key,cited,positive=false,check={}){
 const ctx=context(record),{lines,all}=ctx;
 if(!ctx.valid||cited.length!==2||cited.some(i=>!lines[i]||borrowed.test(lines[i])))return;
 if(!positive){
  const veto=exclusionVeto(ctx,key);
 if(key==='O'&&cited.some(i=>neg.test(lines[i])))return;
  if(key==='C'&&/timing|schedule|different days|earlier|later|dose variation|adjusted doses|two dose|dose levels|\d+(?:\.\d+)?\s*(?:gy|mg\/kg)?\s*(?:or|and|to|-)\s*\d+(?:\.\d+)?\s*(?:gy|mg\/kg)/i.test(all))return;
 if(key==='I'&&/per fraction|per session|dose rate alone|additional irradiation|split doses|divided doses|\d+\s*(?:x|×)\s*\d+\s*Gy|\d+\s*Gy\s*(?:x|×)\s*\d+|boost/i.test(all))return;

  if(veto){check.issue=veto;return;}
  const fact=studyRoles(ctx,key,cited,plan)??contextualWitness(ctx,plan,key,cited,endpoints);
  if(fact)return fact;
 }
 if(key==='N'){
  const w=sizeWitness(ctx,plan,cited,positive);
  if(w)return w;
  if(positive||cited[0]!==cited[1]||counts(lines[cited[0]]).length!==1)return;
  const s=lines[cited[0]], n=counts(s)[0];
  if(n>0&&n<plan.minimumCount&&/^(?:methods: |patients and methods: )?(?:\d+|one|two|three|four|five|six|seven|eight|nine) (?:children|patients|recipients)\b.{0,80}(?:years|aged|median).{0,55}(?:were diagnosed with|underwent|received|were included)/i.test(s)&&
     !subgroup.test(s)&&!neg.test(s)&&!lines.flatMap(counts).some(x=>x>n)&&
     !/additional patients|another group|randomi[sz]ed|controls?|\bn\s*=\s*\d{2,}|only a subset|remaining patients/i.test(all))
   return proof('N','研究对象 '+n+' 例，低于各设计统一下限 '+plan.minimumCount+' 例',cited);
  return;
 }
 if(positive)return verifyDomain(record,plan,key,cited,true);
 if(key==='D'&&/个案|病例报告|case report/i.test(plan.clauses.D)&&
   cited.some(i=>/^case (?:report|presentation): (?:a|an|the) /i.test(lines[i]))&&
   /\b(?:a|an) (?:girl|boy|infant|child|patient|woman|man|\d+.year.old)\b/i.test(all)&&
   !/case series|second case|another patient|our cohort|two cases|we enrolled|additional (?:case|patient)/i.test(all))
   return proof('D','作者在病例报告段描述单例',cited);
 if(key==='P'){
  if(!/ha?ematopoietic|stem.cell|bone marrow|HSCT|BMT|HCT|cord blood|造血干细胞/i.test(all)&&
     cited.every(i=>/(?:renal|kidney|liver|heart|lung|cornea|organ) transplant|肾移植|肝移植/i.test(lines[i])&&!neg.test(lines[i])))
   return proof(key,'研究对象为其他器官移植，非造血干细胞移植',cited);
  if(cited.some(i=>offAge.test(lines[i])))return;
  const age=ageWitness(ctx,cited,false);
  if(age)return age;
  return;
 }
 if(key==='O')return otherEndpoint(ctx,cited)??linkedEndpoint(ctx,cited)??(!possibleOutcome.test(all)?verifyDomain(record,plan,key,cited):undefined);
 if(key==='C'){
  const w=verifyDomain(record,plan,key,cited);
  if(w&&!w.broad)return w;
  return comparison(ctx,cited);
 }
 return verifyDomain(record,plan,key,cited);
}

