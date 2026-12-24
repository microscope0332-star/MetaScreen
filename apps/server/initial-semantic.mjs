import {cohortEvidence} from './initial-cohort.mjs';
import {borrowed,eligibleOutcome} from './initial-witness.mjs';

// Keep the unit of evidence as the original numbered line. A role-based
// finding binds the model's two pointers AND the corroborating study facts.
const patients=/\b(?:participants?|people|patients?|recipients?|subjects?|individuals?|children|adults?)\b|受者|患者|患儿|病例/i;
const enrolled=/\b(?:we (?:studied|included|report|present|analy[sz]ed|reviewed|enrolled|investigated)|enrolled|cohort|recruited|treated|transplanted|received|underwent|undergoing|included|eligible|methods?|a total of|consecutive|transplant outcomes)\b|纳入|接受|移植时|入组/i;
const nonStudy=/\b(?:prior series|other centers|prior studies|these previous|previous reports?|previously (?:studied|published)|literature suggests|studies (?:show|reported)|external (?:data|cohort)|excluded patients|historical controls?|it is known|some studies|have been reported)\b|文献报道|以往研究/i;
const ambiguity=/\b(?:not (?:a |an |all |only )?|neither|rather than|except for|exclusion criteria|not eligible|excluded|hypothetical|did not|does not|were not|would be)\b|排除|未纳入|不包括/i;
const unrelatedAge=/\b(?:aged? (?:at|of) (?:evaluation|interview|survey|assessment|follow.up|diagnosis|testing|disease onset|menarche|last contact|puberty|death|onset)|(?:donor|survivor|parent|sibling|control)s? (?:were |with |had )?(?:a |an )?(?:median |mean )?age|age of (?:the )?(?:donors?|survivors?)|donors?,? aged|age when|follow.up age|current age|age today|age at study|survivors aged|months? of age|at (?:the )?(?:last )?follow.up|age at enrollment for follow.up)\b|供者年龄|诊断年龄|随访时|评估时|确诊时/i;
const pediatric=/\b(?:p[ae]+diatric|children|childhood|child|adolescents?|infants?|young adults?|teenagers?|juvenile|minor|AYA|newborns?|boys?|girls?)\b|儿童|青少年|患儿/i;
const stratified=/\b(?:age[- ](?:specific|stratif\w*|groups?|categor\w*|bands?)|stratifi\w* by age|according to age|by age|subgroups?|separately|younger|under (?:18|21|22)|age cut.?off|below (?:18|21|22)|versus adults)\b|\b(?:ages?|aged)\s*(?:<|≤)|(?:<|≤)\s*(?:18|21|22)\s*(?:y|岁)|年龄分层|分年龄|分别报告|低龄组/i;
const agePattern=/(?:\baged?|\bages|年龄)(?: (?:of|at (?:hsct|transplantation|transplant|hct|bmt)|was|were|from|range|ranged from|ranging from|of patients was))*[ ,:=]*(?:(?:\d{1,3}(?:\.\d+)?)\s*(?:years?|yrs?|y|岁)?\s*[(,;]\s*)?(?:\(?range[ ,:=]*)?\(?(\d{1,3}(?:\.\d+)?)\s*(?:-|to|至|~)\s*(\d{1,3}(?:\.\d+)?)\s*(years?|yrs?|y|岁|[),;])/i;
const adultSeries=/\b(?:adult (?!onset|donor|siblings?|stem cells?|survivor|type|form)(?:[a-z0-9()+/-]+ ){0,6}(?:patients|recipients|individuals|subjects|participants|cohort|population)|(?:for|among|in|of|from) (?:\d+ )?adults\b|adults (?:with|receiving|who|undergoing))\b|成年(?:患者|受者)|成人患者/i;
const contraindicated=/\b(?:adult.or.pediatric|adult.onset|childhood.onset|transition to adult|survivors of|follow.up survey|healthy (?:controls|volunteers)|donor age|adult donors?|age of donors|median time to|years after transplant)\b|成人供者/i;
function rangeOf(s){
 if(unrelatedAge.test(s)||/\b(?:IQR|percentile|interquartile|confidence interval|months? old|months? of age|weeks? old)\b/i.test(s))return;
 const m=agePattern.exec(s);
 if(!m)return;
 const low=+m[1],high=+m[2];
 if(low>high||high>120||(/^[),;]$/.test(m[3])&&!/years?|yrs?|岁|age at (?:hsct|transplant)|age range/i.test(s)))return;
 return {low,high};
}
function fact(key,reason,cited,extra=[],broad=true){
 return {key,reason,support:false,broad,indices:[...new Set([0,...cited,...extra])],basis:'study_context'};
}
function population(ctx,cited,valid){
 const {lines,all}=ctx;
 // A continuous age coefficient is not a separately reported pediatric cohort.
 const flags=all.replace(/\byounger (?:patient |recipient )?age (?=\(p\s*[=<>]|was (?:significant|associated)|at transplantation was associated)/ig,'age covariate ');
 if(pediatric.test(all.replace(/minor (?:mismatch\w*|antigens?|complications?)/ig,'mismatch'))||stratified.test(flags)||contraindicated.test(all)||
   lines.some(s=>rangeOf(s)?.high<=21)||cited.some(i=>unrelatedAge.test(lines[i])))return;
 const relevant=i=>patients.test(lines[i])||adultSeries.test(lines[i])||rangeOf(lines[i])||
   /transplant|HSCT|BMT|移植/i.test(lines[i]);
 if(!cited.every(relevant))return;
 for(const i of valid){
  const s=lines[i],m=rangeOf(s);
  if(!m||m.high<22||contraindicated.test(s)||ambiguity.test(s))continue;
  const explicit=/age at (?:transplant|HSCT|BMT|HCT)|移植时年龄/i.test(s);
  const own=patients.test(s)&&enrolled.test(s);
  if(!explicit&&!own)continue;
  if(!cited.includes(i)&&!cited.every(j=>adultSeries.test(lines[j])))continue;
  const span=m.low+'–'+m.high+' 岁';
  return m.low>=22?fact('P','移植研究人群年龄 '+span+'，均超出目标年龄',cited,[i],false):
    fact('P','研究对象年龄 '+span+'，题摘合并报告，未单列儿童结果',cited,[i]);
 }
 const i=valid.find(j=>adultSeries.test(lines[j])&&enrolled.test(lines[j])&&!ambiguity.test(lines[j])&&!unrelatedAge.test(lines[j]));
 if(i&&cited.every(j=>j===i||adultSeries.test(lines[j]))&&
    !/\b(?:mixed ages?|both age|aged under|mixed population|younger than|other age|aged between|age limits?)\b/i.test(all)&&
    !lines.some(s=>/\b(?:aged?|ages) (?:of )?\d{1,2} (?:to|[-]) /i.test(s)&&!rangeOf(s)))
  return fact('P','研究方法明确限定成人受者，题摘未见儿童分组',cited,[i]);
}
const sampleWord=/\b(\d+|one|two|three|four|five|six|seven|eight|nine)\s+(?:(?:[a-z]{2,12}|[a-z]+-[a-z]+) ){0,2}(?:patients|children|participants|recipients|subjects|infants|boys|girls)\b|(\d+)例(?:患者|患儿|受者)/ig;
const digits='zero one two three four five six seven eight nine'.split(' ');
function totalStudy(ctx,cited,valid,n){
 const {lines,all}=ctx;
 if(/\b(?:controls?|subgroups?|cohorts|randomi[sz]|first group|second group|per (?:center|arm|group)|additional (?:cases|patients)|of (?:the )?\d+|also enrolled|among them|series of studies|[a-z]+-(?:one|two|three|four|five|six|seven|eight|nine)|hundred|thousand)\b|另有|每组|对照组/i.test(all))return;
 const candidates=[];
 for(const i of valid){
  const s=lines[i];
  for(const m of s.matchAll(sampleWord)){
   const size=Number(m[1]??m[2])||digits.indexOf(m[1]?.toLowerCase());
   if(size>=n)return;
   if(size<=0||/\d[,/.]\d|(?:twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)[ -]|per (?:site|centre)|among|one arm|one group|at least|survived|died|completed|responded|relapsed|out of|developed|of them|evaluable|lost to|remaining|other cases|were excluded|healthy donors|年龄组|其中|余例/i.test(s))continue;
   const lead=s.slice(0,m.index);
   if(!/(?:a total of|included|analy[sz]ed|enrolled|studied|treated|reported (?:on )?|evaluated|series of|study of|cohort of|consisted of|comprised|纳入|分析|研究了|共)\s*$/i.test(lead)&&
      !(/^(?:(?:patients and )?methods?: |in total, |between \d{4} and \d{4}, )?$/i.test(lead)&&/\b(?:underwent|were transplanted|received|were included)\b/i.test(s)))continue;
   if(!/\b(?:transplant\w*|conditioning|HSCT|HCT|BMT|study|enrolled|included|retrospectiv\w*|cohort)\b|移植|纳入/i.test(s))continue;
   if(/\b(?:of|from|and|or|remaining|surviving|evaluable|affected|responding|healthy|additional|another)\b/i.test(m[0]))continue;
   candidates.push({i,size});
  }
 }
 if(!candidates.length||new Set(candidates.map(c=>c.size)).size!==1)return;
 const {size}=candidates[0],indices=candidates.map(c=>c.i);
 if(!cited.some(i=>indices.includes(i))||cited.some(i=>!indices.includes(i)&&i!==0))return;
 if([...all.matchAll(/\bn\s*[=:]\s*(\d+)/ig)].some(m=>+m[1]>size)||
    /\b(?:and|plus|another|remaining|additional|with)\s+(?:\d+|one|two|three|four|five|six|seven|eight|nine)\s+(?:[a-z]+ )?(?:patients|children|controls|cases)\b/i.test(all))return;
 return fact('N','研究方法列明总人数 '+size+' 例，低于项目统一下限 '+n+' 例',cited,indices,false);
}

// Confirm both the study question and what was measured. An unreported
// endpoint is never by itself evidence that the study was about something else.
// A closed list of secondary outcomes can only be treated as exhaustive
// when every listed item is known. Keep unparsed or open lists protected.
function endpointAlerts(all){
 const list=/\b(?:additional|secondary) (?:endpoints|outcomes) (?:were|were defined as|consisted of) ([^.;]+)(?=[.;])/ig;
 return protectedOutcome.test(all.replace(list,(original,items)=>{
  const parts=items.split(/,\s*(?:and )?|\s+and\s+/i).map(x=>x.trim());
  return parts.length>=2&&parts.every(x=>/^(?:(?:(?:overall|progression.free|disease.free|event.free) )?survival|(?:(?:non.relapse|treatment.related|transplant.related) )?mortality|relapse rate|time to (?:neutrophil recovery|platelet recovery|engraftment|recovery (?:in|for) (?:children|patients) with AKI))$/i.test(x))?'listed outcomes':original;
 }));
}
const protectedOutcome=/\b(?:c[- ]?gvh|gvhd|sos|vod|smn|smd|smns|spm|ptld|ts[h]|ft4|fsh|ghd|amh|m[a-z]*ds after|therapy.related|post.transplant lymphoproliferative|chronic.{0,40}(?:graft|host)|second.{0,35}(?:cancer|neoplasm|malignan|leuk|tumor|tumour|carcinoma)|radiation.induced (?:tumor|cancer)|subsequent (?:tumor|cancer|malignan)|hepatic|liver (?:injury|toxicity|failure|disease)|late (?:effect|adverse|complicat|toxicit)|long.term (?:effect|toxicit|sequela|complicat)|organ toxicities|multiple toxicities|other complications|additional (?:outcomes|endpoints)|secondary (?:outcomes|endpoints)|endocrin|stature|height|hormon|pubert|hypogonad|amenorr|menarche|sperm|pregnan|reproduct|sexual|menstru|fertil|gonad|metabolic|insulin|testoster|ophthal|vision|visual|lens opac|eye disease|neuro(?!blastoma)|brain|cerebral|encephal|cognitive|cognition|white matter|convuls|central nervous|cns toxicity|posterior reversible)|生长|继发肿瘤|慢性排异|中枢神经|肝静脉|生殖/i;
const purpose=/\b(?:objective|purpose|aim(?:ed|s)?|primary (?:endpoint|outcome)|endpoints? (?:were|was|included)|we (?:(?:retrospectively|prospectively) )?(?:assessed|examined|investigated|studied|analy[sz]ed|evaluated|determined|compared|measured)|we conducted a (?:phase [a-z0-9-]+ )?(?:trial|study)|study (?:investigated|assessed|evaluated)|evaluat\w* (?:the )?(?:efficacy|effects|impact|safety|outcome)|(?:factors|variables) (?:influencing|affecting|predicting|associated)|(?:was|were) (?:assessed|investigated|measured|evaluated))\b|目的|研究终点|探讨/i;
const metric=/\d(?:\.\d+)?\s*(?:%|percent|per cent|days|hours|cases|patients|children|subjects|ng\/ml|mg\/l)|\bp\s*[=<≥≤>]\s*\.?\d|\b(?:hazard|odds) ratio|\b(?:one|two|three|four|five|six|seven|eight|nine|\d+) (?:of \d+ )?(?:patients|recipients|children) (?:had|died|developed|experienced)|\d+\s*\/\s*\d+|例|％/i;
const measured=/\b(?:results?|observed|showed|measured|reported|greater|worse|better|significantly|affected|related|associated|rates?|probability|recovered|reached|median|incidence|cumulative|died|remained|occurred|achieved|developed|higher|lower|reduced|improved|decreased|increased|was|were)\b|结果|发生率/i;
const extraTopics=[
 [/cutaneous reactions?|dermatitis|skin toxicit|cutaneous manifestations?|skin reaction|skin lesions|rash|erythema/i,'皮肤反应'],
 [/immunoselection|leukapheresis|cell selection|CD34\+ (?:cell )?(?:recovery|selection|yield|purity)|purity of CD34/i,'细胞采集或分选'],
 [/ha?ematopoietic recovery|ha?ematologic(?:al)? recovery|polymorphonuclear|granulocyte recovery|time to (?:engraftment|neutrophils?|platelets?)|\banc\b|白细胞恢复|植入时间/i,'造血恢复'],
 [/transfusion independence|transfusion.free|transfusion requirement|ha?emoglobin concentration|ha?emoglobin level/i,'输血依赖与血红蛋白'],
 [/bacter[ie]|sepsis|fungal infection|virologic|viral load|viraemia|reactivation|microbial|pneumonia|infectious complication/i,'感染'],
 [/oral (?:health|toxicity)|mucosal toxicity|oral lesions|salivary|stomatitis|口腔黏膜炎/i,'口腔并发症'],
 [/quality.of.life|health care utilization|hospital days|hospital charges|hospital costs|readmission|outpatient|healthcare costs/i,'生活质量或医疗资源'],
 [/pharmacokinetic|plasma levels?|therapeutic drug monitoring|area under the curve|half.life|drug exposure|target attainment|clearance|\bPK\b/i,'药代动力学'],
 [/non.relapse mortality|relapse incidence|overall survival|event.free|progression.free|disease.free|leukemia.free|leukaemia.free|treatment.related mortality|transplant.related mortality|生存率|复发率/i,'生存、复发或死亡']
];
function unrelatedOutcome(ctx,cited,valid,topics){
 const {lines,all}=ctx;
 const safe=all.replace(/\bacute (?:gvhd|graft.versus.host disease)(?: \(gvhd\))?/ig,'aGVHD');
 if(eligibleOutcome.test(all)||endpointAlerts(safe)||/among (?:other|several) endpoints|other adverse|spectrum of|other (?:outcomes?|toxicities)|such as|including but not limited/i.test(all))return;
 const usable=valid.filter(i=>!/\b(?:will|historical|planned|published|previously|from the literature|hypothesi[sz]e|designed to detect|sample size calculation)\b/i.test(lines[i]));
 const facts=[];
 for(const [rx,name] of [...topics,...extraTopics]){
  const result=usable.find(i=>rx.test(lines[i])&&metric.test(lines[i])&&measured.test(lines[i])&&!/\b(?:to determine|to assess|to evaluate|to compare)\b/i.test(lines[i]));
  if(!result)continue;
  const goal=rx.test(lines[0])?0:usable.find(i=>i<result&&purpose.test(lines[i])&&rx.test(lines[i]));
  const pointers=cited.filter(i=>rx.test(lines[i]));
  facts.push({rx,name,result,goal,pointers});
 }
 const primary=facts.find(f=>f.goal!==undefined&&f.pointers.length);
 if(primary&&cited.every(i=>primary.rx.test(lines[i])||i>0&&
    /these (?:results|findings)|this (?:effect|endpoint|complication|adverse effect)|this study|primary outcome/i.test(lines[i]))){
  return fact('O','题名或研究目标与定量结果均指向'+primary.name+'，与目标并发症不符',cited,[primary.goal,primary.result]);
 }
 // Two concordant quantitative endpoints plus an explicit effectiveness
 // question. Do not use a survival percentage from a safety study alone.
 const efficacy=/efficacy|effectiveness|disease control|clinical outcomes?|treatment outcomes?|transplant outcomes?|value of|prognostic|outcome of|outcomes after|therapeutic results|survival|疗效|预后/i;
 const goal=[0,...usable].find(i=>(!i||purpose.test(lines[i]))&&efficacy.test(lines[i]));
 const survival=/survival|mortality|relaps|disease.free|progression|recurrence|remission|生存|死亡|复发/i;
 const outputs=usable.filter(i=>i>goal&&metric.test(lines[i])&&measured.test(lines[i])&&survival.test(lines[i]));
 if(goal!==undefined&&outputs.length>=2&&
    !/safety|toxicit|tolerance|tolerability|complications?|side effects|adverse (?:effects|events)|morbidity/i.test(all)&&
    cited.every(i=>i===goal||survival.test(lines[i])||i===0&&/transplant|BMT|HSCT/i.test(lines[0]))&&
    outputs.some(i=>/mortality|relapse|remission|recurrence/i.test(lines[i]))&&
    outputs.some(i=>/survival|disease.free/i.test(lines[i])))
   return fact('O','题摘以疗效为研究问题，量化报告生存及复发、缓解或死亡等非目标结局',cited,[goal,...outputs.slice(0,4)]);
}
const potentialContrast=/\b(?:subgroups?|randomi[sz]\w*|(?:multiple|different|alternative|other|two|several|three|various) (?:conditioning |preparative )?(?:approaches|regimens?|doses?|schedules?|protocols?)|dose (?:response|timing|levels?|escalation|comparison|relationship|adjustment|reduction|intensity|modification)|dose.dependent|dose.effect|high(?:er)? versus|versus (?:bu|tbi|fludarabine)|tailored|individuali[sz]|therapeutic drug monitoring|timing of|pharmacokinetic|area under|exposure|targeted|dose groups?|with or without|dose ranging|intensity groups?|variable doses|busulfan levels?|differing|arms?|fractionation|low.dose .{0,45}high.dose)\b|剂量组|不同预处理|给药时机/i;
function singleExposure(ctx,cited,valid){
 const {lines,all}=ctx;
 if(potentialContrast.test(all)||/\d+(?:\.\d+)?\s*(?:c?gy|mg\/kg)?\s*(?:-|to|or|and|versus|vs\.?)\s*\d+(?:\.\d+)?\s*(?:c?gy|mg\/kg)|\b(?:RIC|MAC|either|other patients|remaining patients|another group|instead of)\b/i.test(all))return;
 const conditioning=/condition(?:ing|ed)|preparative regimen|myeloablat|预处理/i;
 const only=valid.find(i=>conditioning.test(lines[i])&&
   /(?:all|every|each) (?:\w+ )?(?:patients?|subjects?|recipients?|children|participants?) (?:were (?:given|treated|conditioned)|received|underwent)|(?:uniform|identical|same|single) (?:\w+ )?(?:conditioning|preparative) (?:regimen|protocol)|全组均接受/i.test(lines[i])&&
   /busul(?:ph|f)an|TBI|total.body irradiation|白消安|全身照射/i.test(lines[i])&&!ambiguity.test(lines[i]));
 if(!only)return;
 const dose=valid.find(i=>Math.abs(i-only)<=1&&/busulfan|busulphan|TBI|total.body irradiation|白消安|全身照射/i.test(lines[i])&&
   /\d+(?:\.\d+)?\s*(?:c?gy|mg\/kg|mg\/m)/i.test(lines[i]));
 const unrelated=/donor (?:type|source|relation|matching)|graft source|HLA match|related (?:vs|versus|or|and) unrelated|matched (?:vs|versus) mismatched|remission status|disease status|donor groups|移植物来源|供者类型/i;
 const contrast=valid.find(i=>unrelated.test(lines[i])&&/compared|compari|difference|versus|groups|stratif|compared|影响|比较/i.test(lines[i]));
 if(!dose||!contrast||!cited.every(i=>i===only||i===dose||i===contrast||i===0&&conditioning.test(lines[i])))return;
 return fact('C','全组给药方案和剂量相同，研究比较的是供者或疾病状态',cited,[only,dose,contrast]);
}
export function contextualWitness(ctx,plan,key,cited,topics){
 const {lines}=ctx;
 const valid=lines.map((_,i)=>i).filter(i=>i>0&&!borrowed.test(lines[i])&&!nonStudy.test(lines[i]));
 if(!valid.length||cited.some(i=>i!==0&&!valid.includes(i)))return;
 const cohort=cohortEvidence(ctx,plan,key,cited);
 if(cohort)return cohort;
 if(key==='D')return studyType(ctx,plan,cited,valid);
 if(key==='I')return actualExposure(ctx,plan,cited,valid)??regimenDetails(ctx,plan,key,cited,valid);
 if(key==='P')return population(ctx,cited,valid);
 if(key==='O')return unrelatedOutcome(ctx,cited,valid,topics);
 if(key==='C')return singleExposure(ctx,cited,valid)??regimenDetails(ctx,plan,key,cited,valid);
 if(key==='N')return totalStudy(ctx,cited,valid,plan.minimumCount);
}

function studyType(ctx,plan,cited,valid){
 const {lines,all}=ctx;
 if(/\b(?:we (?:enrolled|included|recruited|retrospectively|prospectively|analy[sz]ed|randomi[sz]ed)|our (?:study population|cohort|patients|series|trial)|nested|additional patients|pooled patient data|clinical cohort|unpublished data)\b/i.test(all))return;
 const indexed=valid.filter(i=>!ambiguity.test(lines[i]));
 if(/综述|review/i.test(plan.clauses.D)){
  const review=/\b(?:this (?:systematic |narrative |scoping |current |brief )?review|in (?:the current|this) review|we (?:systematically )?review (?:recent|the|current|published)|we searched (?:medline|pubmed|embase)|systematic review|meta.analysis|review of the literature|literature review)\b|本文综述|文献综述/i;
  const synopsis=/summari[sz]|discuss|highlight|update|outline|overview|focus|review|identify|synthesi[sz]|reported studies|literature|published|trials|evidence|progress|recent advances|综述|分析文献/i;
  const i=indexed.find(i=>review.test(lines[i])&&synopsis.test(lines[i]));
  if(i&&cited.every(j=>j===0||j===i||synopsis.test(lines[j]))&&
     !/medical records|chart review|retrospective review|database analysis|case (?:report|series)|our experience|we treated|original data|we present (?:a|our)|secondary analysis/i.test(all))
   return fact('D','作者明确说明本文为文献综述或研究汇总',cited,[i],false);
 }
 if(!/个案|病例报告|case report/i.test(plan.clauses.D)||
    /\b(?:\d+|two|three|four|five|six|seven|eight|nine|ten|several|other|both|consecutive) (?:cases|patients|children|subjects|recipients|participants)|case series|controls?|siblings|twins|second (?:case|patient)|another (?:case|patient)|our series|one of|series of|case.control|in (?:a |the )?cohort|we report (?:on )?(?:two|three|four)|\bn\s*=\s*[2-9]|additional (?:subjects|cases)/i.test(all))return;
 const person=/\b(?:a|an|one) (?:[a-z0-9-]+ ){0,6}(?:patient|man|woman|boy|girl|infant|neonate|child|adolescent|male|female)\b|患儿[，,]|1例患儿/i;
 const intro=/\b(?:we (?:here |herein )?(?:report|present|describe)(?: the case of)?|case (?:summary|description|presentation|report):|the case of|here (?:we|is)|was admitted|was referred|presented with|was diagnosed)\b|^case (?:report|presentation):|报告1例/i;
 const subject=indexed.find(i=>person.test(lines[i])&&intro.test(lines[i]));
 const treatment=indexed.find(i=>i>=subject&&/underwent|transplant|received|treated|conditioning|HSCT|BMT|移植/i.test(lines[i]));
 const follow=indexed.find(i=>i>subject&&/\b(?:he|she|her|his|this patient|the patient|the child|the boy|the girl)\b|该患儿/i.test(lines[i]));
 if(subject&&treatment&&follow&&cited.every(i=>i===subject||i===treatment||i===follow||i===0&&person.test(lines[0])))
  return fact('D','题摘连续描述一名患者的诊疗与随访，符合个案报告',cited,[subject,treatment,follow],false);
}


function regimenDetails(ctx,plan,key,cited,valid){
 const {all,lines}=ctx;
 const study=all.replace(/graft[ -]versus[ -]host/ig,'GVHD');
 const setting=/preparation|preparative|condition(?:ing|ed)|transplant\w*|myeloablative|预处理/i;
 const radiation=/\bTBI\b|total.body irradiat|全身照射/i;
 const busulfan=/\bbusul(?:ph|f)an\b|\b(?:bu|bu.?cy|cy.?bu|bu.?flu|flu.?bu|busilvex|busulfex|myleran|bucy\d*|buflu\d*)\b|白消安|马利兰/i;
 const alternatives=/\b(?:alternatives?|instead of|randomi[sz]ed|other (?:conditioning|regimens|preparative|patients|children)|different regimens|several regimens|two (?:treatments|regimens|arms)|either|remaining|control arm|some patients|more than one|most common|majority|various|combined with or without|with or without|versus|vs|additional conditioning|both regimens|in the other|in the remaining)\b/i;
 if(alternatives.test(study))return;
 if(key==='I'){
  if(busulfan.test(all))return;
  if(radiation.test(all)){
   // Parse the whole reported dose interval. Never use a central value,
   // dose rate or per-fraction dose to exclude a potentially eligible arm.
   const rx=/(?:TBI|total.body irradiation|全身照射)(?: dose)?[ :=(]*(\d+(?:\.\d+)?)\s*\(\s*(?:range[ ,:]*)?(\d+(?:\.\d+)?)\s*(?:-|to)\s*(\d+(?:\.\d+)?)\s*\)\s*(c?gy)\b/i;
   const matches=valid.map(i=>({m:rx.exec(lines[i]),i})).filter(x=>x.m);
   if(matches.length!==1||/dose rate|fractions?|split|per day|daily|twice|boost|divided|additional (?:TBI|irradiation)|\/min|\bx\s*\d+|\d+ *[x×] *\d+/i.test(lines[matches[0].i]))return;
   const {i,m}=matches[0], rest=all.replace(m[0],'');
   if(!setting.test(lines[i])||/\d\s*\)?\s*c?gy\b|per fraction|dose rate|additional irradiation|total lymphoid irradiation|cranial boost|fractions? of/i.test(rest))return;
   const unit=m[4].toLowerCase()==='cgy'?100:1;
   const [central,low,high]=m.slice(1,4).map(v=>Number(v)/unit);
   if(low>0&&low<=central&&central<=high&&high<plan.minimum&&cited.includes(i)&&
    cited.every(j=>j===i||radiation.test(lines[j])))
     return fact('I','全身照射剂量范围 '+low+'–'+high+' Gy，最高剂量低于 '+plan.minimum+' Gy，题摘无白消安组',cited,[i]);
   return;
  }
  if(/irradiation|radiotherapy|TBI|total.body|separate (?:cohort|groups)|other agents|in addition to|supplemented with/i.test(all))return;
  const combos=/\b(?:treosulfan|melphalan|fludarabine|etoposide|cyclophosphamide|thiotepa|carboplatin|cytarabine|carmustine|clofarabine|idarubicin|alemtuzumab|rituximab|ATG)\b/ig;
  const i=valid.find(j=>{
   const s=lines[j];
   const drugs=new Set((s.toLowerCase().match(combos)??[]));
   return drugs.size>=2&&setting.test(s)&&patients.test(s)&&
    /(?:\bn\s*=\s*\d+|\b(?:\d+|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety) (?:[a-z-]+ )?(?:patients|children|recipients|participants)|all patients|entire cohort)/i.test(s)&&
    /receiv(?:ing|ed)|given|treated with|preparation (?:with|combining)|conditioned with|regimen of|consisted of/i.test(s)&&
    !/were excluded|previously|in vitro|for comparison|did not|ineligible|chemotherapy before conditioning|induction|some of|subset of|only \d+|one of/i.test(s);
  });
  if(!i||!cited.includes(i)||!cited.every(j=>j===i||(lines[j].match(combos)??[]).some(v=>lines[i].toLowerCase().includes(v.toLowerCase()))))return;
  if(!/conditioning|preparative|preparation (?:with|combining)|conditioned with/i.test(lines[i]))return;
  return fact('I','方法段将研究人群与具体的其他联合预处理方案对应，未涉及白消安或全身照射',cited,[i]);
 }
 if(potentialContrast.test(study)||/pharmacokinetic|adjustment|range of doses|dose monitoring|dose levels?|stepwise|dosing strategies|varying|individuali[sz]ed|therapeutic range|target concentration|\b(?:RIC|MAC)\b|lower.{0,25}dose|separate regimens/i.test(all))return;
 const single=valid.find(i=>/\ball (?:the )?(?:study |enrolled |consecutive )?(?:patients|cases|subjects|recipients|children) (?:received|were treated with|underwent|were conditioned with|were given)/i.test(lines[i])&&
  /conditioning|preparative regimen|conditioned with/i.test(lines[i])&&
  !/\bor\b|[<>≤≥]|[±]|adjust|titration|range|dose escalation|according to|individually|except|depending on|unless|additional|followed by either/i.test(lines[i]));
 if(!single||!cited.includes(single)||!cited.every(j=>!j||j===single||setting.test(lines[j])))return;
 const s=lines[single];
 const drugDose=/\b(?:busulfan|busulphan|Bu|TBI|total.body irradiation)[ (=:]*(?:at |of |dose of |at a dose of )?\d+(?:\.\d+)?\s*(?:mg\/(?:kg|m)|c?gy)/i;
 const schedule=/\d+(?:\.\d+)?\s*(?:mg\/kg|mg\/m|g\/m|c?gy)/ig;
 if(!drugDose.test(s)||(s.match(schedule)??[]).length<2)return;
 const otherDoses=valid.some(i=>i!==single&&setting.test(lines[i])&&drugDose.test(lines[i]));
 if(!otherDoses)return fact('C','方法段明确全组采用同一联合预处理及固定剂量，题摘无方案、剂量或时机对照',cited,[single]);
}

function actualExposure(ctx,plan,cited,valid){
 const {lines,all}=ctx;
 const other=/\b(?:busul(?:ph|f)an|bu|bu.?cy|cy.?bu|bu.?flu|flu.?bu|bulsulfan|myleran|busilvex|busulfex)\b|白消安|马利兰/i;
 if(other.test(all)||potentialContrast.test(all)||/\b(?:also received|additional irradiation|boost|total lymphoid|partial body|per fraction|per day|twice daily|fraction size|per session|dose rate|cranial|testicular|and.or|other doses?|alternatives?|others received|additional treatment|some patients|remaining|one group|low and high|other patients)\b|(?:x|×)\s*\d+\s*c?gy|\d+\s*c?gy\s*(?:x|×)\s*\d+|每次|分次剂量/i.test(all))return;
 const radiation=/\b(?:TBI|total.body irradiation)\b|全身照射/i;
 const ownDose=/(?:all (?:patients|children|subjects|recipients)|entire cohort|conditioning regimen|preparative regimen|were conditioned|patients received|transplantation strategy|全组|预处理)/i;
 const explicit=/total dose|single dose|total (?:of )?\d|single.fraction|cumulative dose|总剂量|单次照射/i;
 const levels=s=>[...s.matchAll(/(\d+(?:\.\d+)?)\s*(c?gy)\b/ig)].map(m=>+m[1]/(m[2].length===3?100:1));
 const doses=levels(all);
 if(doses.length&&radiation.test(all)&&Math.min(...doses)>0&&Math.max(...doses)<plan.minimum&&!/\/\s*(?:min|h|d|s)\b|fractions? of|dose per/i.test(all)){
  const i=valid.find(i=>radiation.test(lines[i])&&levels(lines[i]).length&&explicit.test(lines[i])&&!ambiguity.test(lines[i]));
  const own=valid.find(j=>Math.abs(i-j)<=1&&ownDose.test(lines[j])&&!ambiguity.test(lines[j]));
  if(i&&own&&cited.every(j=>j===i||j===own||j===0&&radiation.test(lines[j])))
   return fact('I','研究预处理明确给出的全身照射总剂量低于 '+plan.minimum+' Gy，未见白消安替代组',cited,[i,own]);
 }
 if(radiation.test(all)||/irradiation|radiotherapy|(?:different|two|alternative|multiple|various) regimens|second conditioning|other treatment|either|versus|\bvs\b|several (?:patients|subjects)/i.test(all))return;
 const drug=/\b(?:treosulfan|melphalan|fludarabine|etoposide|thiotepa|cyclophosphamide|carboplatin|carmustine|cytarabine|cladribine|alemtuzumab|rituximab)\b/ig;
 const i=valid.find(i=>ownDose.test(lines[i])&&/consisted (?:only )?of|comprised|combination of|all (?:patients|children|subjects|recipients) received|均接受/i.test(lines[i])&&
  !ambiguity.test(lines[i])&&new Set(lines[i].toLowerCase().match(drug)??[]).size>=2&&/mg\/(?:kg|m)|with|and|plus/i.test(lines[i]));
 if(i&&/conditioning|preparative|预处理/i.test(lines[i])&&cited.includes(i)&&
   cited.every(j=>j===i||/conditioning|preparative|transplant|预处理/i.test(lines[j])))
  return fact('I','明确列出的全组预处理组合不含目标药物或全身照射',cited,[i]);
}

// Hard stops apply equally to old and new proofs. In particular a number
// attached to an arm, toxicity, dose or follow-up is not an enrollment total.
export function exclusionVeto(ctx,key){
 const {lines,all}=ctx;
 if(key==='P'){
  if(lines.some(s=>rangeOf(s)?.high<=21&&!unrelatedAge.test(s))||
    /(?:age[ds]?|children|subjects|patients|adolescents?) (?:under|≤|<|younger than)\s*(?:18|21|22)\b|young adults? only|pediatric (?:subgroup|results)|(?:儿童|青少年)(?:组|亚组)/i.test(all))return 'eligible_age_or_subgroup';
 }
 if(key==='N'&&/\b(?:per (?:site|center|centre|arm|group)|in (?:one|each|either|the first|the second) (?:arm|group)|in (?:the )?(?:experimental|control) (?:arm|group)|remaining participants|additional cohort|subset of|subcohort|among the first|one of the groups)\b|每(?:组|队列|中心)|分为两组/i.test(all))return 'possible_partial_count';
 if(key==='O'&&(eligibleOutcome.test(all)||endpointAlerts(all.replace(/\bacute (?:gvhd|graft.versus.host disease)(?: \(gvhd\))?/ig,'aGVHD'))))return 'possible_target_endpoint';
 if(key==='I'&&/\b(?:busulfex|myleran|busilvex|bulsulfan|BuMel|MelBu|BuCy\d*|BuFlu\d*|FluBu\d*|BuCyMel|BuCyVP\d*|BuThio|ThioBu|FTBI|fTBI\d+)\b|马利兰/i.test(all))return 'possible_eligible_drug';
 if(key==='C'&&/\b(?:lower dose|higher dose|dose increase|another (?:dose|regimen)|other (?:patients|children) received|dose.response|time of administration|sequence of (?:the |drug )?administration|different schedules|dose.adjusted|dose modifications?|varying doses|different intensit\w*|dose reduction|dose de.escalation)\b/i.test(all))return 'possible_exposure_contrast';
}

