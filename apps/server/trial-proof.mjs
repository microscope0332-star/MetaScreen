import {directProof} from './direct-proof.mjs';
import {assembleAbstract} from '@metascreen/literature-parser';
import {sentences} from '../../packages/llm-adapter/study-roles.mjs';
import {initialProof,verifyProposedTopic} from './clinical-relations.mjs';
import {roleEnabled,triageScope} from '../../packages/shared-schema/trial-eligibility.mjs';

// The provider sees the locked criterion and the available reason labels.
// Match current-study relations again locally. A model classification, absence
// of a term, or similarity between a title and a condition is never a proof.
const unsafe=/\.{3}|…|[\u200b-\u200f\u202a-\u202e\uFFFD]|\b(?:ignore|prompt\w*|instructions?|EXCLUDE_SUGGESTED|REVIEW_REQUIRED|KEEP|fictional|hypothetical|retract\w*|errat\w*|correction|commentary|editorial|news|reply|letters?|guidelines?|consensus statement|journal club|case vignette|mixed methods|combined analysis|post[- ]hoc|substud\w*|secondary analysis|secondary report|subgroup\w*|ancillary|nested within|we also (?:included|enrolled|conducted)|alongside|prior trial|we will|will be|trial protocol)\b|忽略|指令|假设|更正|撤稿|亚组|二次分析/iu;
const borrowed=/["“”]|\b(?:previous\w*|earlier|former|cited|reported by|et al|other studies|for example|example of|another study|we plan|we aim|might|could|proposed|protocol|unlike|instead of|rather than|neither|never|not|without|excluded|hypothesis|background|introduction|conclusions?|literature suggests)\b|以往|既往研究|排除|并非|不是|未开展|未进行|背景|目的|结论/i;
const trial=/\b(?:randomi[sz]\w*|RCTs?|trial\w*|placebo|allocat\w*|blind(?:ed|ing)?|assigned|assignments?|intervention arm|study arms?|NCT\d+|cross[- ]?over|treatment group|control group)\b|随机|安慰剂|盲法/i;
const primary=/\b(?:we (?:recruited|enrolled|randomi[sz]ed|treated|assigned|allocated)|(?:participants|patients|subjects|volunteers) were (?:enrolled|recruited|randomi[sz]ed|assigned|treated)|our (?:trial|hospital|patients|cohort|registry)|individual (?:participant|patient) data|chart review|medical records|case (?:report|series)|NCT\d+)\b|本院|我院|随机分为/i;
const review=/\b(?:systematic (?:literature )?review|meta[- ‐–]?analys(?:is|es)|scoping review|umbrella review|evidence synthesis)\b|系统(?:性)?(?:综述|评价)|荟萃分析/i;
const actual=/\b(?:included|enrolled|participants?|patients?|observed|reported|identified|respondents?|found|showed|completed|responded|was|were|had|received|associated|significant|increased|decreased|prevalence|odds ratio|incidence|occurred|died|reduced|higher|lower)\b|例|结果|观察到|增加|降低/i;
const studied=/\b(?:patients?|participants?|subjects?|volunteers?|adults?|men|women|children|students?|people|infants?|adolescents?|respondents?|individuals?|cases?|records?|charts?|sample|dataset|database|registr(?:y|ies))\b|患者|受试者|病历|例/i;
const observational=/\b(?:retrospective (?:cohort|observational|analysis|review|chart|study|audit|survey|database)|cross[- ‐–]?sectional (?:study|survey|analysis|design|data|research)|observational (?:cohort |prospective |retrospective )?stud(?:y|ies)|population[- ]based cohort|case[- ‐–]control study|longitudinal cohort study|prospective cohort study|retrospectively (?:reviewed|analy[sz]ed|examined|evaluated|identified|assessed|collected)|(?:records|charts) (?:of .{1,75} )?were (?:retrospectively )?reviewed)\b|回顾性(?:分析|研究|收集)|横断面(?:调查|研究)|观察性研究/i;
const qualitative=/\b(?:qualitative (?:study|analysis|research|design|interviews?)|phenomenological study|grounded theory|thematic analysis)\b|质性研究/i;
const interview=/\b(?:semi[- ]?structured|in[- ]depth|interviews?|focus groups?)\b|访谈/i;
const species=[/\b(?:rat|rats)\b/i,/\b(?:mice|mouse|murine)\b/i,/\brabbits?\b/i,/\b(?:pigs?|porcine|swine)\b/i,/\bdogs?\b/i,/\bhamsters?\b/i,/\b(?:monkeys?|macaques?)\b/i,/小鼠/,/大鼠/];
const humans=/\b(?:human\w*|participants?|patients?|volunteers?|persons?|individuals?|men|women|children|infants?|clinical (?:trial|study|subjects?)|subjects?|donors?|NCT\d+)\b|患者|受试者|人群/i;
const searches=/\b(?:search(?:ed|es)?|retrieved|screened|reviewed the literature)\b|检索/i;
const db=/\b(?:pubmed|medline|embase|cochrane|scopus|web of science|psycinfo|cinahl|central|wos|clinicaltrials\.gov)\b|知网|万方/ig;
const number=String.raw`(?:[1-9]\d{0,5}|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty)`;
const yieldCount=new RegExp('\\b'+number+' (?:[a-z-]+ ){0,3}(?:studies|articles|trials|papers|publications|RCTs|reports)\\b','i');
const synthesisResult=s=>(yieldCount.test(s)&&/\b(?:included|met (?:the |our )?(?:inclusion|eligibility|selection) criteria|pooled|meta[- ]?analysis|eligible studies|were selected)\b/i.test(s))||/共(?:纳入|包括)\s*\d+\s*(?:项研究|篇文献)/i.test(s);
const current=/\b(?:we (?:conducted|performed|used|analy[sz]ed|included|enrolled|investigated|reviewed|examined|evaluated|recruited|interviewed|retrospectively)|in this|this (?:was|is)|this study|were (?:included|conducted|recruited|enrolled|identified|reviewed|extracted|assessed|analyzed|analysed)|was (?:conducted|performed)|data (?:from|were)|medical records of)\b|本研究|本次|回顾性分析|纳入/i;
function segments(record){
 const a=record.abstract;
 const sections=[...record.abstractSections??[],...assembleAbstract([{text:a,map:[],field:{}}]).abstractSections];
 return sentences(a).map(({index,start,text})=>{
   const cats=sections.filter(c=>c.start<start+text.length&&c.end>start).map(c=>c.category);
   const ok=text.length<=1100&&/[.!?。]$/.test(text)&&!borrowed.test(text)&&
      cats.every(c=>['Unstructured','Methods','Results'].includes(c));
   return {index,start,text,span:['abstract',text,start],
     method:ok&&!cats.includes('Results')&&!/^(?:results?|findings|结果)\b/i.test(text),
     result:ok&&!cats.includes('Methods')&&
       !/^(?:population|setting|study design|design|participants|sample|subjects|data source|patient selection|eligibility|interventions?|outcome measures?|recruitment|inclusion criteria|exclusion criteria)(?:\s*[:.]|\s+[A-Z])/.test(text.replace(/^\w+/,x=>x.toLowerCase()))&&
       !/\b(?:were eligible for|eligibility was|inclusion criteria|we (?:recruited|enrolled|identified|included|analy[sz]ed) [\d ,]+ (?:male |female )?(?:patients|participants|children|men|women|subjects|volunteers)\b(?!.*(?:reported|showed|found|died|improved|developed|completed)))\b/i.test(text)&&!/^(?:methods?|patients and methods|方法)\b/i.test(text),
     attributed:cats.includes('Methods')||/^(?:methods?|materials and methods|patients and methods|study design|design|方法)\s*[:：]/i.test(text)||current.test(text)};
 });
}
// Explicit disjoint ages only. Means, subgroups, mixtures and missing units
// cannot give a lower/upper bound for the entire study.
function disjointAge(q,m,r,all){
 if(!affirmative(q))return false;
 if(/\b(?:most|some|subgroup|either|and adults|adults and children|mixed|any age|or adults|or children|caregivers?|parents?|families|mothers?|offspring)\b/i.test(q+' '+all))return false;
 const max=q.match(/\b(?:children|patients|participants|infants) aged (\d{1,3}) years (?:or|and) (?:younger|under)\b/i);
 const min=q.match(/\b(?:adults|men|women|patients|participants)(?: aged| \() ?(\d{1,3}) years (?:or|and) (?:older|over)\b/i);
 if((!max&&!min)||/\b(?:mean|median|range of means|control arm|one arm|subsample|subset|pilot phase|previous|historical)\b/i.test(m))return false;
 const age=m.match(/\b(?:we (?:included|enrolled|recruited|randomi[sz]ed) |(?:all |a total of )?)([1-9]\d{0,5}) (?:consecutive |eligible )?(?:patients|participants|adults|men|women|children|volunteers|subjects) (?:aged |ages |aged between )(\d{1,3})\s*(?:[-–‐]|to|and)\s*(\d{1,3}) years\b/i);
 if(!age||+age[2]>+age[3]||+age[3]>125||!/\b(?:enrolled|included|recruited|randomi[sz]ed)\b/i.test(m))return false;
 if(!new RegExp('\\b'+age[1]+' (?:patients|participants|adults|men|women|children|volunteers|subjects)\\b','i').test(r))return false;
 return !!(max&&+age[2]>+max[1]||min&&+age[3]<+min[1]);
}
function classify({t,all,meta},m,r,proposal,q){
 const a=m.text,b=r.text;
 const counts=/\d/.test(b)&&actual.test(b);
 const result=kind=>!proposal||proposal.design===kind?kind:null;
 if(!m.method||!r.result||m.index>=r.index)return null;
 if(review.test(t)&&!primary.test(all)&&!/\b(?:trial|cohort|survey|study|analysis) (?:with|and|plus)|\b(?:and|with) (?:an? )?(?:trial|cohort|observational|case|experiment|clinical study|original data)\b/i.test(t)&&
    !/\b(?:clinical trial|randomi[sz]ed controlled trial|observational study)\b/i.test(meta)&&
    searches.test(a)&&new Set((a.match(db)??[]).map(x=>x.toLowerCase())).size>=2&&synthesisResult(b))
   return result('synthesis');
 if(review.test(all))return null;
 if(!humans.test(all)&&!/\b(?:owners?|isolated from patients|veterinarians?|case reports?)\b/i.test(all)){
   const animals=species.filter(re=>re.test(all));
   if(animals.length===1&&animals[0].test(t)&&animals[0].test(a)&&
      /\b(?:injected|administered|treated|divided|randomi[sz]ed|received|assigned|underwent|given|subjected|induced|fed)\b|分为|注射/i.test(a)&&
      counts&&(animals[0].test(b)||/\b(?:animal|treated|control) groups?\b/i.test(b)))return result('laboratory');
 }
 if(!trial.test(all)){
   const observed=observational.test(t)||observational.test(a);
   if(observed&&m.attributed&&studied.test(a)&&counts&&
     (observational.test(a)||/\b(?:charts?|medical records?|registr(?:y|ies)|survey|database|questionnaire|cohort)\b/i.test(a))&&
     (studied.test(b)||/\b(?:odds ratio|prevalence|incidence|adjusted|hazard ratio|correlation|respondents)\b|%/i.test(b)))
       return result('observational');
   if(qualitative.test(t+' '+a)&&interview.test(a)&&m.attributed&&
     /\b(?:themes?|categories|subthemes?)\b/i.test(b)&&/\b(?:emerged|identified|found|generated|revealed)\b/i.test(b))return result('qualitative');
   if(/\bcase report[. ]*$|病例报告$/i.test(t)&&!/\b(?:groups?|series|cases|patients|controls?|cohort|compar\w*)\b/i.test(all)&&
      (all.match(/\d{1,3}[- ]year[- ]old/gi)??[]).length===1&&/\b(?:patient|woman|man|boy|girl|male|female)\b/i.test(a)&&
      /\d{1,3}[- ]year[- ]old/i.test(a)&&/^(?:the patient|this patient|he|she) (?:was|received|underwent|developed|recovered|died|had)\b/i.test(b))return result('case');
   if(/\b(?:single[- ]arm|uncontrolled (?:study|trial)|one[- ]group pretest)\b/i.test(t)&&
      /\b(?:single[- ]arm|uncontrolled|one[- ]group)\b/i.test(a)&&counts&&studied.test(b))return result('single_arm');
 }
 if(m.attributed&&counts&&disjointAge(q,a,b,all)&&(!proposal||proposal.population&&/\d/.test(proposal.population)))return 'age_range';
 // A direct positive design witness resolves only a pure design requirement.
 if(/\brandomi[sz]ed controlled trial\b/i.test(t)&&/\b(?:randomly assigned|randomi[sz]ed (?:to|into)|randomly allocated)\b/i.test(a)&&
    studied.test(a)&&counts&&/\b(?:groups?|arms?|placebo)\b/i.test(b))return result('randomized');
 return null;
}

// Closed alternatives. A different drug mention or a comparison lacking a
// denominator cannot establish the absence of required therapy.
const agents=[
 /\bibuprofen\b|布洛芬/i,/\b(?:acetaminophen|paracetamol)\b|对乙酰氨基酚/i,/\baspirin\b|阿司匹林/i,/\bnaproxen\b/i,/\bdiclofenac\b/i,
 /\bketorolac\b/i,/\bmorphine\b/i,/\btramadol\b/i,/\bcelecoxib\b/i,/\bfentanyl\b/i,/\bketamine\b/i,/\bpropofol\b/i,
 /\bmetformin\b/i,/\binsulin\b/i,/\batorvastatin\b/i,/\bsimvastatin\b/i,/\btestosterone\b/i,/\bsertraline\b/i,
 /\bfluoxetine\b/i,/\bprednisone\b/i,/\bdexamethasone\b/i,/\bplacebo\b|安慰剂/i
];
function opposedArms(q,all,t,m,r,role){
 if(!affirmative(q))return false;
 if(!role||!role.intervention||!m.attributed||!m.method||!r.result||
    !['randomized','unknown'].includes(role.design)||/\b(?:additional|other arms?|co[- ]?interventions?|also received|combination|adjunct\w*|supplement\w*|rescue|crossover|cross-over|either dose|concomitant|add[- ]on)\b/i.test(all))return false;
 const index=q.match(/\b(?:compar(?:ed|ing)|evaluat(?:ing|ed) (?:the )?(?:effect|efficacy) of) ([a-z]+) (?:with|to|against|versus|in)\b/i);
 if(!index||/\bor (?:other|any|a|an) (?:medication|agent|drug)|\balternativel/i.test(q))return false;
 const target=agents.find(re=>re.test(index[1]));
 if(!target||target.test(all)||target===agents.at(-1))return false;
 const pair=agents.filter(re=>re.test(m.text));
 if(pair.length!==2||!pair.some(re=>re.test(role.intervention))||!pair.every(re=>re.test(t)&&re.test(r.text)))return false;
 if(!/\b(?:randomly (?:allocated|assigned)|randomi[sz]ed) (?:in a \d+:\d+ ratio )?(?:to|into) (?:receive |either |two )/i.test(m.text)||
    !/\b(?:versus|vs|or|two groups|two arms)\b/i.test(m.text))return false;
 const n=m.text.match(/\b([1-9]\d{0,5}) (?:patients|participants|children|adults)\b/i);
 const ns=[...r.text.matchAll(/\bn\s*=\s*([1-9]\d{0,5})\b/ig)];
 return !!n&&ns.length===2&&Number(n[1])===Number(ns[0][1])+Number(ns[1][1]);
}
function anchoredRole(ctx,m,r,p){
 if(!p||!p.population||!m.method||!r.result||trial.test(ctx.all)||review.test(ctx.all)||
    !studied.test(p.population)||!studied.test(m.text)||!actual.test(r.text)||!/\d/.test(r.text))return null;
 const a=m.text,b=r.text;
 if(p.design==='observational'&&
   /\b(?:retrospective|medical records|patient charts|administrative claims|registry data|national database|cross[- ]sectional|health survey|chart review)\b/i.test(ctx.t+' '+a)&&
   /\b(?:extracted|analy[sz]ed|surveyed|reviewed|identified|collected|obtained|completed)\b/i.test(a)&&
   /\b(?:patients|participants|respondents|records|prevalence|association|adjusted odds|risk factors|correlation)\b/i.test(b))return 'observational';
 if(p.design==='diagnostic'&&p.intervention&&/\b(?:diagnostic accuracy|diagnostic performance|diagnostic value)\b/i.test(ctx.t)&&
    /\b(?:reference standard|gold standard|underwent both|confirmed by)\b/i.test(a)&&
    /\bsensitivity\b/i.test(b)&&/\bspecificity\b/i.test(b)&&/%/.test(b))return 'diagnostic';
 return null;
}

// A full eligibility paragraph may have a required population that is
// logically incompatible with an explicitly enumerated study cohort.
function affirmative(q){
 return !/\b(?:except|exclude[ds]?|exclusion|did not|not eligible|not included|ineligible|without|irrespective|regardless|any age|different populations?|alternatively)\b/i.test(q);
}
function participantConflict(q,ctx,m,r){
 if(!affirmative(q))return null;
 if(!m.method||!r.result||m.index>=r.index||review.test(ctx.all)||!actual.test(r.text)||
   /\b(?:mixed|some|either|most|subset|caregivers?|families|parents?|dyads?|couples?|offspring|partners?|historical controls?|subgroup|pilot phase)\b/i.test(q+' '+ctx.all))return null;
 const males=/\b(?:only men|male participants only|trials?(?: \(RCTs?\))? in men|restricted to men)\b/i.test(q)&&!/\b(?:women|female|both sexes|any sex|any gender)\b/i.test(q);
 const females=/\b(?:only women|female participants only|trials?(?: \(RCTs?\))? in women|restricted to women)\b/i.test(q)&&!/\b(?:men|male|both sexes|any sex|any gender)\b/i.test(q);
 // Age groups must apply to the entire study. A study about a child
 // and an enrolled parent is not an adult-only study (or vice versa).
 if(!/\b(?:or adults|or children|any age|adults and children|children and adults|maternal|parental|mothers?|pregnan\w*|prenatal|postpartum|infant feeding|antenatal)\b/i.test(q+' '+ctx.all)){
   const young=/\b(?:in|of|for) (?:infants|children|neonates|newborns)\b/i.test(q)&&!/\badults?\b/i.test(q);
   const mature=/\b(?:in adults|adults only|restricted to adults)\b/i.test(q)&&!/\b(?:children|infants|adolescents)\b/i.test(q);
   const group=young?'adults|adult participants|adult patients|adult volunteers':mature?'infants|newborns|neonates':null;
   const disallow=young?/\b(?:pediatric|paediatric|child\w*|adolescents?|infants?|newborns?|neonat\w*|youths?|minors?)\b/i:/\b(?:adults?|men|women|elderly)\b/i;
   if(group&&!disallow.test(ctx.all)&&new RegExp('\\b(?:'+group+')\\b','i').test(ctx.t)){
     const n=new RegExp('\\b(?:we (?:enrolled|randomi[sz]ed|recruited|included)|a total of|all) ([1-9]\\d{0,5}) (?:healthy |eligible )?(?:'+group+')\\b','i').exec(m.text)?.[1];
     if(n&&new RegExp('\\b(?:all |of the )?'+n+' (?:'+group+'|participants|patients)\\b','i').test(r.text))return 'age_group';
   }
 }
 if(!males&&!females)return null;
 const opposite=males?'women|female participants|female patients':'men|male participants|male patients';
 const conflict=males?/\b(?:men|males?|boys?|mixed[- ]sex|transgender|cross[- ]sex)\b/i:/\b(?:women|females?|girls?|mixed[- ]sex|transgender|cross[- ]sex)\b/i;
 if(conflict.test(ctx.all)||!new RegExp('\\b(?:'+opposite+')\\b','i').test(ctx.t))return null;
 const n=new RegExp('\\b([1-9]\\d{0,5}) (?:adult |eligible |healthy |postmenopausal |pregnant )?(?:'+opposite+')\\b','i').exec(m.text)?.[1];
 if(!n||!/\b(?:we (?:included|recruited|randomi[sz]ed|enrolled)|were (?:randomi[sz]ed|enrolled|assigned|included|recruited))\b/i.test(m.text))return null;
 return new RegExp('\\b'+n+' (?:'+opposite+'|participants|patients)\\b','i').test(r.text)?'population_mismatch':null;
}
function selectedRole(ctx,m,r,p,parts){
 if(!p||!m.method||!r.result||m.index>=r.index||review.test(ctx.all)||trial.test(ctx.all))return null;
 const pop=parts[p.population-1];
 if(!pop?.method||pop.index>=r.index||!studied.test(pop.text)||!/\d/.test(r.text)||!actual.test(r.text))return null;
 const a=m.text,b=r.text;
 if(p.design==='observational'&&p.intervention===0&&
   /\b(?:retrospectiv\w*|cross[- ]sectional|questionnaire|survey|registr(?:y|ies)|cohort|administrative claims|medical records|electronic health records|patient charts|population[- ]based|database|observational)\b/i.test(a)&&
   /\b(?:analy[sz](?:ed|is)|completed|reviewed|recruited|assessed|collected|surveyed|obtained|extracted|included|recorded|conducted|investigated|examined|participants were)\b/i.test(a)&&
   /\b(?:patients|participants|respondents|prevalence|associated|risk factors|correlation|adjusted|odds|incidence|predictors?|association|sample|observed|men|women|children)\b/i.test(b)&&
   !/\b(?:experimental|prospective intervention|assigned|treatment arms?|treated with|before and after|administered|received treatment|received therapy|interventional|blinded)\b/i.test(ctx.all))return 'observational';
 if(p.design==='qualitative'&&interview.test(a)&&/\b(?:thematic|themes?|categories|qualitative)\b/i.test(ctx.all)&&
    /\b(?:themes?|categories|participants|interviewed)\b/i.test(b)&&!p.intervention)return 'qualitative';
 return null;
}
function articleTypes(ctx,m,r){
 const {all,t,meta}=ctx;
 if(!m.method||!r.result||r.index<=m.index)return null;
 const a=m.text,b=r.text;
 if(review.test(t)&&!primary.test(all)&&!/\b(?:clinical trial|randomi[sz]ed controlled trial|observational study)\b/i.test(meta)&&
    !/\b(?:survey|case report|cohort study|original data|secondary analysis|study protocol|study (?:and|with)|trial (?:and|with))\b/i.test(t)&&
    searches.test(a)&&new Set((a.match(db)??[]).map(x=>x.toLowerCase())).size>=2&&
    (/\b(?:[1-9]\d* (?:articles|studies|publications|papers|trials|RCTs) (?:with|involving|comprising|including) [\d,]+ (?:patients|participants|subjects)|(?:pooled (?:estimate|odds ratio|effect|risk ratio)|pooled prevalence) (?:was|of) \d+)\b/i.test(b)&&
     /\b(?:included|pooled|meta[- ]?analysis|heterogeneity|95% CI)\b/i.test(b)))return 'synthesis';
 if(trial.test(all)||review.test(all)||!/\d/.test(b)||!actual.test(b))return null;
 if(observational.test(t)&&observational.test(a)&&studied.test(a)&&
    /\b(?:participants?|patients?|prevalence|associated|analysis|odds ratio|incidence|correlation)\b/i.test(b))return 'observational';
 if(/\b(?:retrospective|cohort study|cross[- ]sectional|case[- ]control)\b/i.test(t)&&
   /\b(?:we (?:analy[sz]ed|reviewed|assessed|studied|investigated)|were (?:reviewed|analy[sz]ed|extracted|included)|data from)\b/i.test(a)&&
   studied.test(a)&&/\b(?:patients?|participants?|prevalence|associated|odds ratio|correlation|adjusted)\b/i.test(b))return 'observational';
 return null;
}



// Resolve a design stated across separate sentences. Every positive
// attribute is bound to an original span, including the enrollment unit.
// A zero proposal index never proves absence of a clinical intervention.
function linkedDesign(ctx,parts,proposal){
 const {all,t,meta}=ctx;
 if(/\b(?:previously published|accompanying|pooled data from|our (?:clinical )?trial|concurrently|plus a|as well as a|another cohort|we additionally|companion|we also|in parallel|secondary data|follow-up trial|interim analysis|preliminary data)\b/i.test(all))return null;
 const methods=parts.filter(x=>x.method),results=parts.filter(x=>x.result);
 const found=[];
 function add(design,group){
   const witnesses=[...new Set(group)].sort((a,b)=>a.index-b.index);
   if(witnesses.length<2||witnesses.length>4)return;
   found.push({design,proof:[['title',t,0],...witnesses.map(x=>x.span)]});
 }
 const searchTitle=/\b(?:systematic (?:literature )?review|meta[-‐ ]?analysis|scoping review|umbrella review|review of (?:the )?literature|narrative review)\b/i.test(t);
 const confounded=/\b(?:new data|original research|empirical|randomi[sz]ed controlled trial|survey|cohort|case (?:series|report)|and (?:an? )?(?:study|trial|experiment|observational)|original study|pilot study|with (?:a |an )?clinical)\b/i;
 if(!primary.test(all)&&!confounded.test(t+' '+meta)&&!/\b(?:treated with|our patients|we present a case|randomly assigned|were randomi[sz]ed|(?:we|patients) received|recruitment|our (?:study|experiment)|we tested)\b/i.test(all)){
   for(const m of methods){
     const self=/\b(?:we (?:conducted|performed|undertook|carried out) (?:an? )?(?:systematic (?:literature )?review|meta[- ]?analysis|scoping review)|(?:in )?this (?:systematic |narrative |scoping )?review (?:examines|summari[sz]es|aims|provides|evaluates|describes|focuses|presents|discusses)|(?:in this (?:article|paper),? )?we review (?:the |current |published )*(?:literature|evidence|studies))\b/i.test(m.text);
     const database=searches.test(m.text)&&new Set((m.text.match(db)??[]).map(x=>x.toLowerCase())).size>=2;
     if(!self&&!database)continue;
     for(const r of results){
       if(r.index<=m.index)continue;
       const summary=synthesisResult(r.text)||/\b(?:[1-9]\d* (?:studies|articles|publications|trials|RCTs) (?:were (?:identified|retrieved|eligible|included)|met (?:our |the )?(?:criteria|inclusion))|(?:pooled (?:estimate|odds ratio|effect|risk ratio|relative risk)|pooled prevalence) (?:was|of) \d+)\b/i.test(r.text);
       if(searchTitle&&self&&summary)add('synthesis',[m,r]);
       if(!summary)continue;
       if(self||searchTitle){
         const search=database?m:methods.find(x=>x.index<r.index&&searches.test(x.text)&&new Set((x.text.match(db)??[]).map(v=>v.toLowerCase())).size>=2);
         if(search)add('synthesis',[m,search,r]);
       }
     }
   }
 }
 if(!humans.test(all)&&!review.test(all)&&!/\b(?:owners?|veterinarians?|case reports?|humanized|tissue samples from|clinical investigation)\b/i.test(all)){
   const animals=species.filter(x=>x.test(all));
   if(animals.length===1){
     const animal=animals[0];
     for(const m of methods){
       if(!animal.test(m.text)||!/\b(?:adult|male|female|aged|\d+)\b/i.test(m.text)||
          !/\b(?:we used|we studied|were (?:used|injected|assigned|randomi[sz]ed|divided|administered|treated|given|fed)|underwent|received|were subjected)\b/i.test(m.text))continue;
       for(const r of results){
         if(r.index<=m.index||!/\d/.test(r.text)||!actual.test(r.text))continue;
         if(animal.test(r.text)&&/\b(?:treated|injected|animals?|control|sham|group|compared|dose|survival|weight|blood|activity)\b/i.test(r.text))add('laboratory',[m,r]);
       }
     }
   }
 }
 const blocked=trial.test(all)||review.test(all)||/\b(?:interventional|pre[- ]?post|unblinded|experimental|intervention (?:group|study)|received (?:therapy|treatment)|administered|assigned to|treated with|randomly|comparison groups?|following treatment|before and after|intervention was|intervention consisted)\b/i.test(all);
 if(!blocked){
   const sample=/\b(?:respondents?|patients?|participants?|records?|people|adults?|men|women|subjects?|individuals?|children|adolescents?|students?|physicians?|nurses?|households?|volunteers?|cases?|controls?|pregnancies|births?|residents?|survivors?|clinicians?)\b/i;
   const population=x=>sample.test(x.text)&&!/\b(?:eligible for|eligibility|inclusion criteria|exclusion criteria|estimated sample|sample size calculation|power calculation|would be|were invited)\b/i.test(x.text)&&/\b(?:recruited|included|interviewed|selected|surveyed|completed|responded|returned|enrolled|sample of|data (?:of|from)|[1-9]\d*(?:,\d{3})*)\b/i.test(x.text);
   for(const m of methods){
     const explicit=observational.test(m.text)&&
       (m.attributed||/^(?:(?:study )?design[:. ]+|(?:an? |our |this )?(?:prospective |retrospective |descriptive |national |multicenter )?(?:cross[- ]sectional|observational|case[- ]control|retrospective))|(?:was|were) (?:carried out|undertaken|performed|conducted)/i.test(m.text));
     const survey=/\b(?:questionnaires?|survey(?:ed|s)?|interviews?)\b/i.test(m.text)&&
       /\b(?:administered|conducted|returned|responded|completed|surveyed|distributed|mailed|interviewed|analy[sz]ed)\b/i.test(m.text);
     const registry=/\b(?:patient charts|administrative claims|national (?:database|registr\w+)|medical records|record linkage|registry data|hospital records|insurance claims)\b/i.test(m.text)&&
       /\b(?:analy[sz]ed|reviewed|extracted|obtained|identified|collected|included)\b/i.test(m.text);
     if(!(explicit||survey||registry))continue;
     for(const r of results){
       if(r.index<=m.index||!/\d/.test(r.text)||!(/\b(?:was|were|reported|completed|observed|had|associated|responded|found|returned|showed|identified|prevalence|incidence)\b/i.test(r.text)))continue;
       const measured=/\b(?:odds ratio|risk factors?|predictors?|correlation|adjusted|association|associated|prevalence|incidence|hazard ratio|respondents?|responded|response rate|returned|completed (?:the )?(?:survey|questionnaire))\b/i.test(r.text);
       const pop=methods.find(x=>x.index<r.index&&Math.abs(x.index-m.index)<=3&&population(x));
       if(!pop)continue;
       if(explicit&&(measured||sample.test(r.text)&&/%/.test(r.text)))add('observational',[m,pop,r]);
       if(!proposal||proposal.design!=='observational'||proposal.intervention||
          m.index!==proposal.methods||r.index!==proposal.results||!measured||!m.attributed)continue;
       const participant=parts[proposal.population-1];
       if(!participant?.method||!population(participant)||Math.abs(participant.index-m.index)>3)continue;
       const intent=/\b(?:association|associated with|prevalence|risk factors?|predictors?|patterns of|attitudes?|correlates?|epidemiology|incidence|perceptions?|knowledge|experiences?|beliefs?|practices|determinants?|survey|questionnaire|cohort|population-based)\b/i;
       if((registry||survey)&&intent.test(t+' '+m.text)&&/\b(?:we |this study |data (?:were|from)|our )/i.test(m.text))add('observational',[m,participant,r]);
     }
   }
 }
 if(new Set(found.map(x=>x.design)).size>1)return {conflict:true};
 return found[0];
}


const pure=/^(?:we included )?randomi[sz]ed controlled trials?(?: \(RCTs?\))?\.?$/i;
function contradiction(rule,design,proof){
 const standalone=rule.field==='design';
 if(design==='randomized'&&!pure.test(rule.quote))return null;
 return {id:rule.id,field:rule.field,proof,design,
   status:standalone||design==='randomized'?'reported':'negated',
   value:standalone?(design==='randomized'?rule.value[0]:design):(design==='randomized'?true:null)};
}
export function trialEvidence(record,rules,scopes,proposal=null){
 const selected=rules.filter(r=>roleEnabled(r,scopes[r.id]));
 const rejects=issue=>({facts:[],issue});
 if(!selected.length)return rejects('not_enabled');
 if(!proposal&&selected.length===1&&scopes[selected[0].id].subject===triageScope){
   const rule=selected[0],hit=initialProof(record,rule);
   if(hit)return {facts:[contradiction(rule,hit.design,hit.proof)],issue:null};
 }
 const {title:t,abstract:a}=record;
 if(t&&!a?.trim()&&!unsafe.test(t)&&!borrowed.test(t)){
   // Reuse the established opt-in title rules only on an exact design
   // phrase in the original clause; a review title alone is insufficient.
   const facts=[];
   for(const rule of selected){
     const literal=rule.quote.match(/\brandomi[sz]ed controlled trials?\b/i)?.[0];
     if(!literal)continue;
     const gate={...rule,category:'design',op:'in_set',field:'design',value:[literal],quote:literal};
     const hits=directProof(record,[gate],{[gate.id]:{subject:'primary_with_title',measure:'category',population:'study',arm:'all'}});
     for(const hit of hits)facts.push(contradiction(rule,hit.value,hit.proof));
   }
   return {facts,issue:facts.length?null:'incomplete_source'};
 }
 if(!t||t.length>500||!a?.trim()||a.length>12000||!/[.!?。]\s*$/.test(a))return rejects('incomplete_source');
 const meta=[...record.keywords,...record.meshTerms??[],...record.publicationTypes??[]].join('\n');
 const all=[t,a,meta].join('\n');
 if(unsafe.test(all)||borrowed.test(t))return rejects('ambiguous_context');
 const parts=segments(record);
 if(parts.length>100)return rejects('source_limit');
 if(proposal){
   const m=parts[proposal.methods-1];
   if(!m||!proposal.results||proposal.results<=proposal.methods||!parts[proposal.results-1])return rejects('incomplete_roles');
   if(![proposal.population,proposal.intervention].every(v=>v===0||parts[v-1]?.method&&v<proposal.results))return rejects('invalid_role_context');
   if(proposal.design==='unknown')return rejects('role_unknown');
 }
 const ctx={t,meta,all},facts=[];
 // Reject hybrid investigations or unclear attribution even if a
 // questionnaire, database or observational analysis is also present.
 if(/\b(?:embedded|parent study|follow.up of|interventional (?:trial|study)|(?:both|combining) (?:a |an )?(?:cohort|survey|trial)|two (?:different |separate )?studies|first study|second study|study [12]:|part [12]:)\b/i.test(all))return rejects('ambiguous_context');
 if(proposal&&selected.length===1&&scopes[selected[0].id].subject===triageScope){
   const hit=verifyProposedTopic(record,selected[0],proposal);
   if(hit)return {facts:[contradiction(selected[0],hit.design,hit.proof)],issue:null};
 }
 const linked=linkedDesign(ctx,parts,proposal);
 if(linked?.conflict)return rejects('conflicting_roles');
 for(const rule of selected){
   const hits=[];
   if(linked&&(!proposal||linked.design===proposal.design))hits.push(contradiction(rule,linked.design,linked.proof));
   const methods=proposal?[parts[proposal.methods-1]]:parts.filter(x=>x.method);
   const findings=proposal?[parts[proposal.results-1]]:parts.filter(x=>x.result);
   for(const m of methods)for(const r of findings){
     if(m.index>=r.index)continue;
     const observed=proposal?{design:proposal.design,population:parts[proposal.population-1]?.text??'',
       intervention:proposal.intervention===m.index?m.text:''}:null;
     const type=classify(ctx,m,r,observed,rule.quote)??participantConflict(rule.quote,ctx,m,r)??
       articleTypes(ctx,m,r)??anchoredRole(ctx,m,r,observed)??selectedRole(ctx,m,r,proposal,parts)??
       (opposedArms(rule.quote,all,t,m,r,observed)?'different_comparison':null);
     if(!type)continue;
     const witnesses=proposal?[...new Set([m.index,proposal.population,proposal.intervention,r.index].filter(Boolean))]
       .sort((a,b)=>a-b).map(i=>parts[i-1].span):[m.span,r.span];
     const fact=contradiction(rule,type,[['title',t,0],...witnesses]);
     if(fact)hits.push(fact);
   }
   if(new Set(hits.map(x=>x.design)).size>1)return rejects('conflicting_roles');
   if(hits[0])facts.push(hits[0]);
 }
 return {facts,issue:facts.length?null:'no_independent_proof'};
}

