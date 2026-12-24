// Resolve referents before evaluating pediatric transplant criteria.
// These routines receive normalized views and return source line numbers.
// The caller still validates the verbatim source spans and the locked gates.
import {borrowed} from './initial-witness.mjs';
const nonIndex=/\b(?:previously used|prior studies|in the past|previous studies|has previously been|past studies|other studies|several studies|previously described|prior reports|historically|previously reported)\b/i;
const own=/\b(?:we (?:here |retrospectively |prospectively )?(?:used|included|investigated|observed|evaluated|report|analy[sz]ed|compared|treated|reviewed|studied|present|describe)|our study|our patients|enrolled|our cohort|methods?:|underwent|were treated|were given|received|were included|we compared|undergoing|patients? with)\b/i;
const patient=/\b(?:patients?|participants?|subjects?|recipients?|individuals?|cases?|children|boys?|girls?|infants?|neonates?|women|men)\b/i;
const treatment=/\b(?:stem.cell rescue|transplant\w*|condition\w*|preparative|[a-z]*H?SCT|HCT|BMT|graft|infusion|engraft\w*|received|treated|underwent|transplanted|therapy)\b|移植/i;
const source=(i,s)=>i>0&&!borrowed.test(s)&&!nonIndex.test(s);
function hit(key,reason,cited,lines,broad=false){
 return {key,reason,support:false,broad,basis:'population_context',indices:[...new Set([0,...cited,...lines])]};
}
const individual=/\b(?:a|an|one) (?:[a-z0-9-]+ ){0,6}(?:patient|boy|girl|infant|neonate|man|woman|child|adolescent|male|female)\b|\bone of our patients\b/i;
const series=/\b(?:case series|our cohort|our series|additional (?:patients?|cases?)|another (?:patient|case)|siblings|twins|second (?:case|patient)|(?:the|both|several|other|these|multiple|our) patients|two cases|series of|participants|subjects|controls?|matched pairs|prospective cohort|we enrolled|we treated \d+|we compared|our population|index patient and|of the \d+|in a cohort|\d+ (?:cases|patients|children|participants))\b/i;
function clinicalCase(ctx,cited,valid,plan){
 const {lines,all}=ctx;
 if(!/个案|病例报告|case report/i.test(plan.clauses.D)||series.test(all.replace(/one of our patients/ig,'the case').replace(/(?:no|without) (?:HLA[- ]matched |matched )?siblings/ig,'no related donor'))||
   /\b(?:a series|plus a|randomi[sz]ed|case.control|case study of \d+|two patients|other cases|cohort study|each patient|study group|age range|median age|mean age|n\s*=|we identified|retrospective (?:review|study|analysis)|family members|three cases)\b/i.test(all))return;
 const description=/\b(?:this (?:article|paper|report) (?:reports|describes|presents)|we (?:here |herein )?(?:present|report|describe)|this is a report|here we|case (?:description|presentation|report)|the case of|is (?:reported|presented|described)|one of our patients)\b/i;
 const age=/\b(?:a|an) (?:\d+|[a-z]+)[- ](?:yr|year|month|day|week)s?[- ]old (?:[a-z]+ )?(?:boy|girl|infant|man|woman|child|patient|male|female)\b/i;
 const one=valid.find(i=>individual.test(lines[i])&&(description.test(lines[i])||age.test(lines[i])&&treatment.test(lines[i])));
 if(!one)return;
 const tx=valid.find(i=>i>=one&&treatment.test(lines[i]));
 const later=valid.find(i=>i>one&&/\b(?:the (?:child|patient|boy|girl|infant)|this (?:patient|child|boy|girl|case|infant)|he|his|she|her)\b/i.test(lines[i]));
 const described=description.test(lines[one])||individual.test(lines[0]);
 if(!tx||!described||!later&&!/this (?:article|paper|report) (?:reports|describes) the case of/i.test(lines[one]))return;
 if(!cited.every(i=>i===0||i===one||i===tx||i===later||description.test(lines[i])||individual.test(lines[i])))return;
 return hit('D','病例叙述明确指向一名受者，且有该患者的移植或治疗经过',cited,[one,tx,...(later?[later]:[])]);
}

const numerals='zero one two three four five six seven eight nine ten eleven twelve'.split(' ');
const num=x=>Number(x)||numerals.indexOf(x.toLowerCase());
const words=/\b(\d+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve) (?:(?:p[ae]+diatric|older|consecutive|eligible|young|adult|male|female|stem cell|transplant|evaluable|treated|enrolled|sickle cell|[A-Z]{2,7}) ){0,3}(?:patients|children|subjects|individuals|recipients|infants|boys|girls|participants)\b/g;
function counts(s){
 const a=s.replace(/^(?:[A-Za-z][A-Za-z ]+: )?([A-Z])([a-z]+) /,v=>v.toLowerCase());
 return [...a.matchAll(words)].filter(m=>!/[a-z0-9,-]$/i.test(a.slice(0,m.index))).map(m=>num(m[1]));
}
function smallCohort(ctx,cited,valid,n){
 const {lines,all}=ctx;
 const trial=all.replace(/graft[ -]versus[ -]host/ig,'GVHD');
 if(/\b(?:cases? and controls?|controls?|versus|matched pairs|two (?:cohorts|groups|arms)|subgroup|subset|either group|another group|the other|remaining|additional (?:children|cases|patients)|randomi[sz]ed|divided into|in each (?:arm|cohort)|per (?:treatment|institution|hospital)|from a cohort|of (?:the |all )?\d+ (?:\w+ )?patients|hundred|thousand)\b/i.test(trial))return;
 const countList=lines.flatMap(counts);
 if(!countList.length||Math.max(...countList)>=n)return;
 const size=Math.max(...countList);
 if(size<=0||[...all.matchAll(/\bn\s*[=:]\s*(\d+)/ig)].some(m=>+m[1]>size))return;
 if(counts(lines[0])[0]===2&&size===2&&/\b(?:in|of|for) two (?:patients|children|cases|infants)\b/i.test(lines[0])){
  const pair=valid.find(i=>(lines[i].match(/\b\d+[- ](?:months?|years?|yrs?)[- ]old (?:boy|girl|male|female|infant|child|patient)\b/ig)??[]).length===2&&treatment.test(lines[i]));
  const both=valid.find(i=>/both (?:patients|children|infants|cases)/i.test(lines[i]));
  if(pair&&both&&cited.every(i=>i===0||i===pair||i===both))
   return hit('N','题名与方法逐例说明共 2 例，低于统一样本下限 '+n,cited,[pair,both]);
 }
 const i=valid.find(i=>counts(lines[i]).length===1&&counts(lines[i])[0]===size&&
  /(?:were (?:enrolled|included|studied)|are reported here|constituted the study population|were recruited|were eligible for this study)\b/i.test(lines[i])&&
  !/following \d+|lost to|among|after excluding|only \d+|complet|survivors|died|of these|healthy controls|additional|other patients|\b(?:excluded|in each|per group|one group|evaluable|responders|initially|remained|at least)\b/i.test(lines[i]));
 if(!i||!cited.every(j=>j===0||j===i||counts(lines[j]).includes(size)))return;
 const confirm=valid.find(j=>j!==i&&counts(lines[j]).includes(size)&&
   /(?:all (?:\d+|\w+) (?:patients|recipients|children)|of the (?:\d+|\w+) (?:patients|recipients|children))/i.test(lines[j]));
 if(confirm)return hit('N','入组人数和结局分母相互印证，共 '+size+' 例，低于统一下限 '+n,cited,[i,confirm]);
}
const ageStrata=/\b(?:separately|age.specific|stratified by age|by age groups?|children (?:were|had|showed|achieved|experienced|developed)|in children|among children|in (?:the )?(?:children|p[ae]+diatric) (?:cohort|population|group|subgroup)|p[ae]+diatric (?:outcomes?|results?)|younger (?:patients|group|children)|under (?:21|18|22)|young adults?|adolescent and young)\b|\b(?:aged?|ages)\s*[<≤]|单独报告|分别报告|儿童组/i;
function enrolledAdults(ctx,cited,valid){
 const {lines,all}=ctx;
 if(ageStrata.test(all.replace(/children were (?:assigned|classified) (?:to |as )?risk/ig,'baseline risk'))||/age at (?:follow.up|diagnosis|evaluation)|donor age|adult.onset|childhood cancer survivors|survivors of childhood|age at interview|adult donors?|at final evaluation|aged (?:1[0-9]|20|21)(?:-| to )(?:1[0-9]|2[01])\b/i.test(all))return;
 const study=[0,...valid].map(i=>lines[i].replace(/minor (?:mismatch\w*|antigens?|toxicities|complications)|minority/ig,'mismatch')).join(' ');
 const range=/\b(?:aged?|ages)(?: at (?:HSCT|transplantation))?(?: of| was)?[ ,:=]*(?:\d+(?:\.\d+)?\s*(?:years?|yrs?)?[,; (]+)?(?:range[ ,:=]*)?(\d{1,3}(?:\.\d+)?)\s*(?:-|to)\s*(\d{1,3}(?:\.\d+)?)\s*(?:years?|yrs?|[),;])/i;
 const ages=valid.map(i=>({i,m:range.exec(lines[i])})).filter(({m,i})=>m&&+m[1]<=+m[2]&&+m[2]<=120&&
   !/age at (?:study|follow.up|onset|diagnosis)|age of donors?|IQR|percentile|confidence interval|months old|at last contact|age at (?:assessment|survey)|donors? aged|age of onset/i.test(lines[i]));
 if(ages.some(({m})=>+m[2]<22))return;
 const pediatric=/\b(?:p[ae]+diatric|child(?:ren|hood)?|infant|adolescen\w*|neonatal|AYA|minor|youth)\b/i;
 const adults=/\b(?:adult (?:patients?|subjects?|participants?|recipients?|AML|MDS|(?:acute|chronic) \w+ leuka?emia)|[1-9]\d* adults?|adults (?:with|receiving|treated|undergoing))\b/i;
 if(pediatric.test(study)){
  // Keep pediatric cohorts unless both populations are explicitly counted
  // and every mention of children is a baseline assignment, never a result.
  const pooled=valid.find(i=>/\b\d+ patients (?:were )?adults\b/i.test(lines[i]));
  const children=valid.find(i=>/\b\d+ children (?:were assigned|were classified|were included)\b/i.test(lines[i]));
  const r=ages.find(({i,m})=>cited.includes(i)&&+m[1]<=21&&+m[2]>=22&&treatment.test(lines[i]));
  if(!r||!pooled||!children||pediatric.test(lines[0])||valid.some(i=>i!==children&&pediatric.test(lines[i])))return;
  const combined=valid.find(i=>i>children&&i>pooled&&/(?:overall|cumulative incidence|all patients|patients at risk|\d+%)/i.test(lines[i]));
  if(combined&&cited.every(i=>[0,r.i,pooled,children].includes(i)))
    return hit('P','明确包含成人和儿童，儿童人数仅用于基线分类，题摘未分报结局',cited,[r.i,pooled,children,combined],true);
  return;
 }
 const adultIndex=valid.find(i=>adults.test(lines[i])&&(own.test(lines[i])||/focus on adult|in adult patients/i.test(lines[i]))&&
   !/excluded|not eligible|no adult|unlike|not in adult|compared with adults|previously|background|adult donor/i.test(lines[i]));
 if((adultIndex||adults.test(lines[0]))&&
    !/younger than (?:18|21|22)|age strata|age groups|mixed age|age stratifi|[<≤]\s*(?:21|18) years/i.test(all)&&
    cited.every(i=>!i||adults.test(lines[i])||ages.some(r=>r.i===i))){
   const r=ages.find(({i})=>cited.includes(i)&&patient.test(lines[i])&&treatment.test(lines[i]));
   if(r&&+r.m[1]<=21&&+r.m[2]>=22)
    return hit('P','年龄范围 '+r.m[1]+'–'+r.m[2]+' 岁，题摘未分报儿童结局',cited,[r.i],true);
   if(adultIndex&&(!ages.length||ages.every(({m})=>+m[1]>=22))&&
      (adults.test(lines[0])||/\b\d+ adult (?:patients|recipients|subjects)\b/i.test(lines[adultIndex]))&&
      !/previously (?:used|investigated) in pediatric patients.{0,200}included in (?:our|this) study/i.test(all))
    return hit('P','本研究明确纳入成人，未将既往研究或非年龄亚组视为儿童结果',cited,[adultIndex],true);
 }
}
export function cohortEvidence(ctx,plan,key,cited){
 if(!['D','N','P'].includes(key))return;
 const valid=ctx.lines.map((s,i)=>source(i,s)?i:0).filter(Boolean);
 if(!valid.length||cited.some(i=>i!==0&&!valid.includes(i)))return;
 if(key==='D')return clinicalCase(ctx,cited,valid,plan);
 if(key==='N')return smallCohort(ctx,cited,valid,plan.minimumCount);
 return enrolledAdults(ctx,cited,valid);
}

