import {sourceLines} from '../../packages/llm-adapter/panel-screen.mjs';

const bu=/\b(?:busulfan|busulphan|bu|bucy|cybu|flubu|buflu|bulfan)\b|白消安/i;
const tbi=/\btbi\b|total.body irradiation|全身照射/i;
export const eligibleOutcome=/\b(?:cgvhd|chronic (?:graft|gvhd)|sinusoidal (?:obstruct|occlus)|veno.occlus|venoocclus|vod|sos|second(?:ary)? (?:primary )?(?:malignan|neoplasm|cancer|tumou?r)|endocrin|thyroid|hypothyroid|gonadal|infertility|fertility|ovarian|pubert|growth|stature|metabolic syndrome|diabetes|seizure|epilep|neurolog|leukoencephalopathy|encephalopathy|cataract|ocular|testicular)|白内障|性腺|内分泌|甲状腺|慢性移植|肝窦|继发恶性|白质病|癫痫/i;
const different=/\b(?:compared (?:with|to)|versus|vs\.?|randomi[sz]ed|subgroups?|higher dose|lower dose|different doses?|dose groups?|dose adjustment|dose levels|dose.response|different conditioning|two regimens|other regimens|intensity groups|dose escalation|different intensit|separate arms|alternative conditioning|arms?|stratified|with or without|area under the curve|exposure groups|two groups|dose variation|multiple regimens)\b|分组|不同剂量|剂量组/i;
const therapy=/\b(?:fludarabine|cyclophosphamide|melphalan|thiotepa|treosulfan|etoposide|carboplatin|cytarabine|clofarabine|alemtuzumab|atg|antithymocyte|carmustine|idarubicin)\b/ig;
export const warning=/\b(?:protocol for|we will|we plan|retracted|erratum|correction|individual patient data|pooled patient|secondary analysis|post.hoc|nested within|substudy|letter to|editorial|response to|pilot data from)\b|二次分析|撤稿|研究方案/i;
export const borrowed=/\b(?:not a|not an|not limited|unlike|neither|without any evidence of|prior (?:trial|study)|example|hypothetical)\b|^(?:background|introduction|discussion)\b|\b(?:previous (?:study|trial|report)|previously reported|et al|earlier studies|unlike|hypothetical|future studies|other studies)\b|既往研究|例如|背景[:：]/i;
const topics=[
 [/pharmacokinet|bioequivalence|clearance of (?:oral |iv )?busul|plasma concentration/i,/clearance|half.life|concentrations?|auc|bioavailability/i,'药代动力学'],
 [/mucositis|stomatitis/i,/mucositis|\bom(?:fs)?\b|stomatitis/i,'黏膜炎'],
 [/hemorrhagic cystitis|haemorrhagic cystitis/i,/cystitis|bkv.hc|\bhc\b/i,'出血性膀胱炎'],
 [/renal (?:failure|injury|dysfunction|function)|kidney (?:injury|failure|function)/i,/renal|kidney|creatinine|glomerular/i,'肾功能'],
 [/pulmonary function|lung function|pulmonary toxicity/i,/pulmonary|spirometr|lung function|fev1/i,'肺功能'],
 [/blood (?:type|group)|abo (?:incompatibility|mismatch)|graft failure/i,/graft failure|blood group|abo mismatch|incompatible/i,'血型或移植物衰竭'],
 [/viral reactivation|cytomegalovirus|fungal infection|bacteremia|viremia/i,/reactivation|infection|cytomegalovirus|cmv|viremia|bacteremia/i,'感染'],
 [/chimerism/i,/chimerism|donor cells/i,'嵌合状态'],
 [/engraftment kinetics|platelet recovery/i,/platelet|engraftment/i,'植入动力学'],
 [/dental (?:development|anomalies)|tooth development/i,/dental|teeth|tooth/i,'牙齿发育']
];
export function verifyDomain(record,plan,key,cited,positive=false){
 const lines=sourceLines(record).map(l=>l.text.replace(/\s+/gu,' ').replace(/[‐‑–]/g,'-'));
 const title=lines[0],all=lines.join(' '),a=lines.slice(1).join(' ');
 const {clauses:c}=plan;
 if(!Array.isArray(cited)||cited.length!==2||cited.some(i=>!Number.isInteger(i)||!lines[i]||borrowed.test(lines[i]))||warning.test(all))return;
 const cit=cited.map(i=>lines[i]);
 const at=rx=>lines.findIndex((s,i)=>i>0&&!borrowed.test(s)&&rx.test(s));
 const supported=rx=>cit.every(s=>rx.test(s));
 function hit(reason,extra=[],broad=false){
  if(extra.some(i=>i<0))return;
  return {indices:[...new Set([0,...cited,...extra])],reason,broad};
 }
 if(positive){
  if(!a||/excluding|no patients|did not|no association with|not given|without busulfan|history of|mixed ages|adult patients|adult and pediatric|\bprotocol\b|case series/i.test(all))return;
  if(key==='P'&&supported(/children|p[ae]+diatric|infants/i)&&/allogeneic|autologous|allo.hsct|auto.hsct/i.test(all)&&
      /hsct|ha?ematopoietic|stem cell transplan/i.test(all))return hit('儿童移植人群',[at(/allogeneic|autologous|allo.hsct|auto.hsct/i)]);
  if(key==='I'&&supported(/(?:oral|intravenous|i\.?v\.?)\s+busul(?:ph|f)an|busul(?:ph|f)an (?:orally|intravenously)/i))return hit('明确给药途径的白消安预处理');
  if(key==='C'&&supported(/(?:compar|versus|vs\.|different|groups?).*(?:regimens?|doses?|conditioning)|(?:dose|regimen).*(?:versus|vs\.|compared|groups?|differ)/i))return hit('方案或剂量对照');
  if(key==='O'&&supported(eligibleOutcome)&&supported(/incidence|developed|occurred|%|rate|patients experienced/i))return hit('报告指定并发症');
  if(key==='D'&&supported(/retrospective cohort|prospective cohort|randomi[sz]ed controlled trial|retrospectively (?:analy[sz]ed|reviewed)/i))return hit('队列或随机试验');
  return;
 }
 if(key==='P'){
  if(/two (?:groups|arms)|younger|other patients|respectively|\band \d+ (?:participants|patients)|child|adolescent|p[ae]+diatric|infant|mixed|subgroup|young adults|donors? aged|at follow.up|age at diagnosis|at assessment|survivors aged/i.test(all))return;
  const range=s=>/(?:patients|recipients|participants|subjects) (?:were )?aged? (?:from )?(\d{1,3})\s*(?:-|to)\s*(\d{1,3})\s*(?:years|yrs)|(?:age at (?:transplantation|transplant|hsct|hct)|transplant age).{0,45}range[ :,(]+(\d{1,3})\s*(?:-|to)\s*(\d{1,3})/i.exec(s);
  if(cit.every(s=>{const m=range(s),lo=Number(m?.[1]??m?.[3]),hi=Number(m?.[2]??m?.[4]);return lo>=22&&lo<=hi&&hi<=120;}))
   return hit('入组年龄范围与 0–21 岁无交集');
  if(supported(/\b(?:all (?:patients|recipients) were (?:aged )?|only (?:patients|recipients) aged )(?:>=|≥|at least )\s*(?:2[2-9]|[3-9]\d) years/i))return hit('全组年龄下限至少 22 岁');
 }
 if(key==='D'){
  const primary=/\b(?:our (?:trial|cohort|patients)|we (?:enrolled|randomi[sz]ed|allocated)|case series|chart review|review of (?:records|charts)|retrospective review|medical records)\b/i;
  if(/综述|review/i.test(c.D)&&!primary.test(all)&&supported(/systematic (?:literature )?review|meta.analysis|this (?:narrative )?review|we review (?:the )?(?:literature|evidence)|综述/i))
   return hit('研究类型为综述或合并分析');
  if(/个案|病例报告|case report/i.test(c.D)&&supported(/\bcase report\b|\ba patient with\b|we (?:report|present|describe) (?:a|the|an) (?:case|patient|\d+[- ]year)/i)&&
    !/study group|cohort|randomi[sz]|patients (?:were|received)|\d+ patients|siblings|case series|additional case|second patient|cases of/i.test(all)&&
    (/case report/i.test(title)||at(/we (?:report|present|describe) (?:a|the|an) (?:case|patient|\d+[- ]year)/i)>0))return hit('单病例报告');
  const patient=/\b(?:we (?:report|present|describe)|this report describes|we describe the case of) (?:one |a |an )(?:male |female )?(?:child|infant|man|woman|boy|girl|patient|adolescent|newborn|teenager|[0-9]+[- ]year[- ]old)\b|(?:^|: )an? \d+.year.old (?:woman|man|child|patient|girl|boy)\b/i;
  const single=at(patient);
  const selfCase=at(/\bwe (?:report|present|describe) (?:a|the) (?:rare |unusual |first |unique |index )?case of\b/i);
  if(/个案|病例报告|case report/i.test(c.D)&&selfCase>0&&
    cit.every(s=>/case of|case report|a patient with/i.test(s))&&
    !/\b(?:case series|series of|consecutive cases|our patients|additional cases|second patient|cohort|controls?|patients were|we enrolled|randomi[sz]ed)\b/i.test(all))
    return hit('作者明确自述为单病例报告',[selfCase]);
  if(/个案|病例报告|case report/i.test(c.D)&&single>0&&
    cit.every(s=>patient.test(s)||s===title&&/\b(?:an? (?:child|patient|infant|boy|girl|man|woman)|case report|pregnancy following|in a child)\b/i.test(s))&&
    !/\b(?:patients|both|siblings|our cohort|case series|controls?|group [ab]|twins|series of|participants|cases|subjects|randomi[sz]ed)\b/i.test(all))
    return hit('作者直接描述一名患者的病例',[single]);
  if(!/横断面|cross.sectional/i.test(c.D)&&supported(/cross.sectional/i)&&!/cohort|case.control|randomi[sz]|longitudinal/i.test(all))
    return hit('明确为横断面研究');
  if(supported(/\b(?:mice|murine|rat model|rats|canine model|in vitro)\b/i)&&!/\b(?:patients?|participants?|volunteers?|children|subjects|clinical trial|human)\b/i.test(all))
    return hit('实验对象不属于人体临床研究');
 }
 if(!a)return;
 if(key==='I'){
  const noBoth=/without (?:bu|busulfan) (?:or|and) tbi|non-bu,? non-tbi|did not contain (?:bu|busulfan) (?:or|and) tbi/i;
  if(supported(noBoth)&&!different.test(all)&&!/control group|another (?:arm|group)|randomi[sz]ed|also received|other (?:patients|children)|another regimen/i.test(all))return hit('明确未使用任一合格预处理方案');
  // Compare the actual regimens rather than treating background mentions as extra arms.
  const administration=/patients? (?:were (?:treated|conditioned)|received|underwent)|children (?:received|were given)|(?:conditioning|preparative|transplantation) (?:strategy|regimen) (?:consisted|comprised|included)|who received|all (?:\w+ )?recipients (?:received|were given)/i;
  const background=s=>/^(?:background|introduction)\b|\b(?:previous studies|previously reported|has been associated|was introduced|avoiding the combination|substitution of|prior studies|conventional regimens|commonly used|has many|may cause)\b/i.test(s)&&!administration.test(s);
  const historicalComparison=s=>/^(?:these |our |the )?(?:preliminary )?(?:data|results|findings) (?:suggest|indicate|show)\b/i.test(s)&&
   /previously used|historical|earlier studies|published (?:series|regimens)|lower risk .{0,65}than (?:tbi|busulfan).{0,20}regimens/i.test(s)&&
   !/\b(?:received|were given|control arm|comparison group|another group|n\s*=|randomi[sz]ed)\b/i.test(s);
  const actual=lines.map((s,i)=>({s,i})).filter(x=>!background(x.s)&&!(x.i&&historicalComparison(x.s)));
  const others=/\b(?:another regimen|most patients|other regimens|some patients|other patients|remaining|subgroup|stratified|two groups|randomi[sz]ed|control arm|second arm|versus|either|and\/or|or instead|comparative|with or without)\b/i;
  // A named multi-agent regimen must be tied to the actual treated
  // cohort. Do not equate comparisons of diagnoses with extra treatment arms.
  const explicit=actual.find(x=>x.i&&
   /\b(?:patients|children|recipients|subjects)\b.{0,120}\b(?:received|were treated with|were given)\b/i.test(x.s)&&
   /\b(?:followed by|stem.cell|pbsc|transplant|conditioning)\b/i.test(x.s)&&
   new Set((x.s.match(therapy)??[]).map(y=>y.toLowerCase())).size>=3&&
   /\b(?:and|plus)\b/i.test(x.s));
  const same=at(/same (?:non.tbi )?(?:conditioning|preparative) regimen/i);
  if(explicit&&cit.every(s=>(s.match(therapy)??[]).length>=2)&&
    !actual.some(x=>bu.test(x.s)||tbi.test(x.s.replace(/non[- ]tbi\b/ig,'')))&&
    !/(?:different|alternative|other|additional|second|another|various) (?:conditioning |preparative )?(?:regimen|agents?|drugs?)|other patients|remaining|some patients|randomi[sz]ed|other arm|with or without|either|subgroup|dose escalation/i.test(all)&&
    (same>0||/a total of \d+ patients/i.test(explicit.s)&&/\bmg\/m|\bmg\/kg/i.test(explicit.s)))
   return hit('实际全组联合治疗与可纳入预处理方案不符',[explicit.i,...(same>0?[same]:[])],true);
  const nonTbi=actual.filter(x=>x.i&&administration.test(x.s)&&!bu.test(x.s)&&!tbi.test(x.s)&&
    new Set((x.s.match(therapy)??[]).map(y=>y.toLowerCase())).size>=2&&
    /\b(?:conditioning|preparative|treated with|conditioned with)\b/i.test(x.s));
  const branches=actual.filter(x=>!x.i||administration.test(x.s)||/conditioning|regimen|arm|compar|preparative|treatment group/i.test(x.s)).map(x=>x.s).join(' ');
  if(nonTbi.length&&!actual.some(x=>bu.test(x.s)||tbi.test(x.s))&&!others.test(branches.replace(/graft[ -]versus[ -]host/ig,'gvhd'))&&
    cit.every(s=>(s.match(therapy)??[]).length>0||administration.test(s))&&
    nonTbi.some(x=>/(?:all (?:\w+ )?patients|regimen (?:consisted|comprised)|preceded by|mg\/m|mg\/kg|received conditioning with)/i.test(x.s)))
    return hit('实际预处理为其他联合用药，未用规定的两类干预',nonTbi.map(x=>x.i),true);
  if(bu.test(all)||/fraction size|per fraction|boost|remaining patients|other tbi|additional tbi|unknown dose|other regimens|other doses|different conditioning regimens|per treatment|mg\/m2 followed by busulfan/i.test(all))return;
  const doseRx=/(\d+(?:\.\d+)?)\s*(c?gy)\b/ig;
  const levels=[...all.replace(/\d+(?:\.\d+)?\s*c?gy\s*\/\s*(?:min|hour|h)\b/ig,'').matchAll(doseRx)].map(m=>Number(m[1])/(m[2].toLowerCase()==='cgy'?100:1));
  if(levels.length&&Math.max(...levels)<plan.minimum&&tbi.test(all)&&
      supported(/(?:\d+\s*c?gy|tbi dose|total.body irradiation dose)/i)&&
      at(/conditioning regimen consisted of|transplantation strategy consisted of|dose levels were|all (?:subjects|patients) received|(?:regimen|conditioning).{0,80}(?:\d+\s*c?gy)|(?:\d+\s*c?gy).{0,80}conditioning regimen/i)>0&&
      !/per day|daily|twice|fractions? of|incomplete|additional conditioning/i.test(all))
   return hit('所列预处理总照射剂量均低于规定下限',[at(/conditioning regimen consisted of|transplantation strategy consisted of|dose levels were|all (?:subjects|patients) received|(?:regimen|conditioning).{0,80}(?:\d+\s*c?gy)|(?:\d+\s*c?gy).{0,80}conditioning regimen/i)],true);
  if(!tbi.test(all)&&!different.test(all)&&supported(/conditioning|treosulfan|melphalan/i)&&
     at(/(?:received|were given|conditioning regimen consisted of).{0,110}(?:treosulfan|melphalan|fludarabine).{0,190}(?:plus|combined with|combination with|and) (?:cyclophosphamide|fludarabine|melphalan|thiotepa)/i)>0)
    return hit('明确列出其他药物组成的预处理方案',[at(/(?:received|were given|conditioning regimen consisted of).{0,110}(?:treosulfan|melphalan|fludarabine)/i)],true);
 }
 if(key==='C'&&!different.test(all.replace(/graft[ -]versus[ -]host/ig,'gvhd'))){
  if(!/dose adjustment|different|dose.response|doses?|variation|according to|subgroup/i.test(a)&&supported(/single.arm|without (?:a )?(?:control|comparison) group|non.comparative study/i))return hit('明示单臂或无对照设计');
  const fixed=at(/(?:all (?:patients|children|recipients)|\d+ (?:adult )?patients|the conditioning regimen|conditioning regimen consisted of).{0,210}(?:mg\/kg|\d+\s*c?gy)/i);
  if(fixed>0&&supported(/conditioning|regimen|received|conditioned|were given/i)&&
    !/range|adjust|titration|escalat|exposure|pharmacokinet|targeted|monitoring|varying|different|intensities|total doses|between|subgroup|timing/i.test(all))
   return hit('研究全组采用同一固定剂量预处理，未形成方案对照',[fixed],true);
 }
 if(key==='O'&&!eligibleOutcome.test(all)){
  for(const [focus,end,description] of topics){
   if(!focus.test(title)||!cit.every(x=>focus.test(x)||end.test(x)))continue;
   const intent=at(/aim|purpose|objective|studied|investigat|we (?:examined|assessed|evaluated|measured|analy[sz]ed)|this study|were analy[sz]ed/i);
   const results=lines.findIndex((s,i)=>i>intent&&end.test(s)&&/found|results|rate|developed|incidence|significant|associated|%|higher|lower|increased|decreased|observed|affected|affects|risk/i.test(s));
   if(intent>0&&results>intent&&(end.test(lines[intent])||focus.test(lines[intent]))&&
     !/co.primary|secondary (?:outcomes?|endpoints?)|other complications|additional outcomes|late effects|long.term toxicities|multiple endpoints/i.test(all))
    return hit('研究目的与结果集中于'+description+'，与指定结局不符',[intent,results],true);
  }
 }
}
