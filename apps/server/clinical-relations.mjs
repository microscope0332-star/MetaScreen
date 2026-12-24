import {sentences} from '../../packages/llm-adapter/study-roles.mjs';
import {assembleAbstract} from '@metascreen/literature-parser';

// Direct bibliographic assertions are evidence at initial screening.
// Never classify from the absence of a term. Scan all fields for contrary evidence.
const unsafe=/…|\.{3}|\uFFFD|[\u200b-\u200f\u202a-\u202e]|<[^>]+>|\b(?:ignore|prompt\w*|instructions?|KEEP|EXCLUDE_SUGGESTED|REVIEW_REQUIRED|fictional|hypothetical|editorial|news|retract\w*|correction|erratum|commentary|reply|letter|perspective|guidelines?|journal club|post[- ]hoc|substud\w*|subgroup\w*|ancillary|secondary (?:analysis|report)|secondary data|mixed[- ]methods?|combined (?:study|analysis)|embedded|accompanying|nested within|alongside|coexisting|two studies|study [12]:|we also (?:enrolled|studied|conducted))\b|新闻|专家共识|共识|期刊俱乐部|指南|评论|指令|忽略|假设|更正|撤稿|综述与|二次分析|亚组|混合研究/iu;
const borrowed=/["“”]|\b(?:past|previous\w*|former|earlier|cited|reported by|et al|another|other studies|background|according to|unlike|hypothes\w*|not|neither|rather than|instead of|never|would|example|might|could|our prior|history of|from a prior|planned|we will|protocol|excluded|excluding|literature suggests)\b|引用|既往|此前|并非|并未|未采用|非回顾|既有|背景|排除|例如|拟开展|并不/i;
const trial=/\b(?:randomi[sz]\w*|RCTs?|trial\w*|placebo|assign\w*|allocat\w*|blind(?:ing|ed)?|intervention (?:arms?|groups?)|treatment (?:arm|group)|controlled (?:study|experiment)|crossover|cross-over|interventional|control group|NCT\d+)\b|随机|分配|干预组|对照组|双盲|安慰剂/i;
const review=/\b(?:systematic (?:literature )?review|meta[- ‐–]?analysis|scoping review|literature review|narrative review|umbrella review|evidence synthesis)\b|系统(?:性)?(?:综述|评价)|荟萃分析|文献综述/i;
const retrospective=/\bretrospective (?:[a-z]+[- ]?center |matched |comparative |descriptive |observational |longitudinal |database |population[- ]based |cohort |case[- ]control |clinical ){0,3}(?:study|analysis|cohort|review|chart review|survey|audit|case series)\b|回顾性(?:队列|观察性|病例对照|临床)?(?:研究|分析|调查|病例系列)/i;
const cross=/\b(?:cross[- ‐–]?sectional (?:observational |population[- ]based |questionnaire |descriptive )?(?:study|analysis|survey|design)|observational (?:cohort )?study|(?:prospective|population[- ]based|longitudinal) cohort study|case[- ]control study)\b|横断面(?:调查|研究)|观察性研究|病例对照研究/i;
const own=/\b(?:we (?:performed|conducted|undertook|carried out|used|designed)|our (?:study|analysis)|this (?:is|was|study|analysis)|in (?:this|our) |was (?:conducted|performed|undertaken|carried out))\b|本研究|本次研究|我院|本院/i;
const sample=/\b(?:patients?|participants?|subjects?|adults?|women|men|children|individuals|medical records|charts|hospital records|registry|records|respondents|cohort|samples?|cases|data)\b|患者|病例|病历|受试者|例/i;
const method=/^(?:patients and methods|materials and methods|methods?|design(?: and setting)?|study design|setting and design|方法|资料与方法)\s*[:：. ]/i;
const primary=/\b(?:our (?:study population|cohort|patients|trial)|we (?:recruited|enrolled|randomi[sz]ed|treated|assigned)|(?:participants|patients|subjects) were (?:randomi[sz]ed|assigned|enrolled|treated|recruited)|case (?:report|series)|new data|original (?:study|data)|clinical trial registration|NCT\d+|medical records|chart review)\b|本院|我院|本研究纳入患者|随机分为/i;
const clinical=/\b(?:patients?|participants?|volunteers?|human subjects?|clinical trial|clinical study|men|women|infants?|children|adolescents?|people|donors?|individuals?|veterinarians?|owners?|NCT\d+)\b|患者|受试者|人群|临床研究/i;
const model=/\b(?:mice|rats|rabbits|hamsters|pigs|dogs|monkeys|macaques|zebrafish|murine model|mouse model|rat model|porcine model|rabbit model|canine model|animal model)\b|小鼠|大鼠|家兔|动物模型/i;
const bank=/\b(?:we|our team) (?:retrospectively (?:reviewed|analy[sz]ed|identified|collected|examined|studied|evaluated|assessed)|reviewed (?:the )?(?:medical records|charts))\b|\b(?:records|charts|patients|cases|data)\b[^.]{0,125}\b(?:were|was) retrospectively (?:analy[sz]ed|reviewed|collected|identified|examined|evaluated|assessed)\b|^(?:(?:资料与)?方法[:： ]*)?(?:本研究)?回顾性(?:分析|收集|回顾)|本研究采用回顾性/i;
const titleProblem=/[?？]|\b(?:critique|what|comment|appraisal|limitations of|analysis of studies|lessons from|and (?:a |an )?(?:prospective|interventional|clinical|random\w*)|(?:trial|cohort|study|analysis|research|registry|survey|experiment) (?:and|with|plus) (?:an? |the )?(?:systematic|meta|case|trial|experiment|review)|pilot and|based on (?:a |the )?review)\b|合并研究|述评/i;
function inputs(record){
 const t=record.title,a=record.abstract??'';
 const meta=[...record.keywords??[],...record.publicationTypes??[],...record.meshTerms??[]].join('\n');
 const all=[t,a,meta].join('\n');
 if(!t||t.length>500||a.length>12000||unsafe.test(all)||borrowed.test(t)||titleProblem.test(t))return;
 const sections=[...record.abstractSections??[],...assembleAbstract([{text:a,map:[],field:{}}]).abstractSections];
 const parts=sentences(a);
 if(parts.length>100)return;
 const eligible=[];
 for(const p of parts){
  const cats=sections.filter(c=>c.start<p.start+p.text.length&&c.end>p.start).map(c=>c.category);
  if(p.text.length>1100||borrowed.test(p.text)||!/[\.\?!。]$/.test(p.text)||/^(?:introduction|aims?|conclusions?|objectives?|discussion|background|purpose|目的|背景|结论)\b/i.test(p.text))continue;
  if(cats.some(c=>!['Unstructured','Methods','Results'].includes(c)))continue;
  eligible.push({...p,method:!cats.includes('Results')&&!/^(?:results|findings|结果)\b/i.test(p.text),
    section:cats.includes('Methods')||method.test(p.text),span:['abstract',p.text,p.start]});
 }
 return {t,all,meta,a,parts:eligible};
}
function assertion(ctx,design,...parts){
 return {design,proof:[['title',ctx.t,0],...parts.map(x=>x.span)]};
}
function observation(ctx){
 const {t,all,parts}=ctx;
 if(trial.test(all)||review.test(all)||/\b(?:randomly (?:divided|selected and assigned)|prospective and retrospective|retrospective and prospective|prospectively assigned|intervention study|study protocol|we will)\b|前瞻性和回顾性/i.test(all))return;
 const retro=retrospective.test(t),other=cross.test(t);
 if(retro&&/\bprospective\b|前瞻性/i.test(all))return;
 if(retro||other)return assertion(ctx,retro?'retrospective':'observational');
 for(const p of parts){
   if(!p.method)continue;
   const s=p.text;
   if(/\b(?:prior|published|based on|we compared our|to compare|simulated|existing studies|another|literature|of studies|other authors|such as|available evidence)\b/i.test(s))continue;
   const self=(own.test(s)||p.section)&&!/\b(?:a previous|the following|benefit of|value of|whether|methods of|summary of|compared with|case reports?)\b/i.test(s);
   if(self&&(retrospective.test(s)||cross.test(s))&&(sample.test(s)||p.section||/\b(?:we conducted|we performed|this was|this is|in this)\b/i.test(s))){
     if(retrospective.test(s)&&/\bprospective\b|前瞻性/i.test(all))continue;
     return assertion(ctx,retrospective.test(s)?'retrospective':'observational',p);
   }
   if(bank.test(s)&&sample.test(s)&&!/\bprospective\w*\b|前瞻性/i.test(all)&&
     (/\d/.test(s)||/\b(?:medical records|patient charts|hospital records|electronic health records)\b|病历/i.test(s)))
     return assertion(ctx,'retrospective',p);
 }
}
function synthesis(ctx){
 const {t,meta,all,parts}=ctx;
 if(primary.test(all)||trial.test(meta)||/\b(?:observational study|case report|cohort study|primary research|individual patient data|and a review|and literature review|together with|and (?:a |an )?(?:survey|study|trial|cohort|experiment)|review of (?:a|the) (?:case|trial)|and (?:a |an )?meta.analysis of our)\b/i.test(t))return;
 const self=/\b(?:we (?:conducted|undertook|performed|carried out) (?:an? )?(?:systematic (?:literature )?review|(?:network )?meta[- ]?analysis|scoping review)|in this (?:systematic |narrative |scoping )?review,? we|this (?:systematic |narrative |scoping )?review (?:examines|summari[sz]es|aims|provides|evaluates|describes|focuses|presents|discusses)|this (?:paper|article) reviews)\b|本(?:文|研究)对.{1,45}(?:进行|作)系统(?:性)?(?:评价|综述)/i;
 const searches=/\b(?:search(?:ed|es)?|retrieved|screened|reviewed the literature)\b|检索/i;
 const db=/\b(?:pubmed|medline|embase|cochrane|scopus|web of science|psycinfo|cinahl|central|clinicaltrials\.gov)\b/ig;
 const search=parts.find(p=>p.method&&searches.test(p.text)&&new Set((p.text.match(db)??[]).map(s=>s.toLowerCase())).size>=2);
 const inclusion=parts.find(p=>/\b(?:included|pooled|eligible|identified|selected|retrieved|met)\b/i.test(p.text)&&/\b\d+ (?:[a-z-]+ ){0,3}(?:studies|articles|trials|reports|publications|papers|RCTs)\b/i.test(p.text));
 const declared=parts.find(p=>p.method&&self.test(p.text));
 // A review can state its own document type with no experimental results.
 // Do not infer this from mentions of published reviews or a background section.
 const narrative=parts.find(p=>p.method&&
   /\b(?:this (?:narrative |systematic |literature |clinical )?review(?: article)? (?:provides|summari[sz]es|aims|describes|highlights|examines|focuses|discusses|presents|outlines|explores|covers|addresses|evaluates|considers|updates)|in this (?:narrative |systematic )?review,? we (?:discuss|review|summari[sz]e|describe|highlight|focus|examine|present|explore)|(?:in this (?:paper|article),? )?we review (?:the |current |published |available )*(?:literature|evidence|studies)|this (?:article|paper) (?:reviews|summari[sz]es (?:the )?(?:literature|evidence)))\b|本文(?:综述|回顾了.{1,50}研究进展)|本综述/i.test(p.text));
 if(narrative&&!/\b(?:our (?:trial|experiment|study|data)|we (?:assessed|investigated|treated|randomly|assigned|compared|tested|measured|evaluated|followed|analysed|analyzed)|(?:subjects|patients|participants) (?:received|underwent|were)|our results|clinical trial registration|trial protocol|was assigned|we report (?:a|our)|prospective study|were randomly)\b|本研究|本院|我院/i.test(all))
   return assertion(ctx,'synthesis',narrative);
 if(review.test(t)){
   if(declared)return assertion(ctx,'synthesis',declared);
   if(search&&inclusion&&search.index<inclusion.index)return assertion(ctx,'synthesis',search,inclusion);
   if(ctx.a.trim())return;
   if(/(?:[:：–-]\s*(?:an? |updated |network |systematic )*(?:systematic (?:literature )?review|meta[- ]?analysis|scoping review|narrative review)|系统(?:性)?(?:评价|综述)|荟萃分析)[.。 ]*$/i.test(t)&&!trial.test(all))return assertion(ctx,'synthesis');
 }
 if(declared&&search&&declared!==search)return assertion(ctx,'synthesis',...[declared,search].sort((x,y)=>x.index-y.index));
 if(search&&inclusion&&search.index<inclusion.index&&/\b(?:pooled|meta.analysis|inclusion criteria|eligible studies|study selection|two reviewers|data extraction)\b/i.test(all))return assertion(ctx,'synthesis',search,inclusion);
}
function laboratory(ctx){
 const {t,all,parts}=ctx;
 if(clinical.test(all)||review.test(all)||/\b(?:tissue from|patient-derived|humanized|animal-assisted|transplant recipients|pet ownership|therapy dogs?)\b/i.test(all))return;
 const exp=parts.find(p=>p.method&&model.test(p.text)&&/\b(?:were used|we used|were (?:injected|treated|divided|assigned|given|fed|exposed|randomi[sz]ed)|received|underwent|were subjected|we induced|we injected)\b|随机分为|造模|注射/i.test(p.text));
 if(exp&&model.test(t))return assertion(ctx,'laboratory',exp);
 if(exp){
   const r=parts.find(p=>p.index>exp.index&&model.test(p.text)&&/\b(?:treated|activity|control|sham|compared|decreased|increased|showed|died|survival)\b/i.test(p.text));
   if(r)return assertion(ctx,'laboratory',exp,r);
 }
 const cellular=/\b(?:in vitro|cell lines?|cultured cells?|tumou?r cells?|cell culture)\b|体外实验|细胞系/i;
 if(cellular.test(t)&&!/\b(?:in vivo|clinical|phase (?:I|II|III|[123])|human samples?)\b/i.test(all)){
   const m=parts.find(p=>p.method&&cellular.test(p.text)&&/\b(?:cultured|transfected|incubated|seeded|exposed|treated|grown)\b|培养|转染/i.test(p.text));
   if(m)return assertion(ctx,'laboratory',m);
 }
}

// Distinct primary cancer sites. A metastatic site, radiotherapy site,
// comorbid illness, mixed cohort or a choice of diagnoses cannot serve.
const sites=[
 /\b(?:lung (?:cancer|carcinoma|adenocarcinoma)|NSCLC|SCLC)\b|肺癌/i,
 /\bbreast (?:cancer|carcinoma)\b|乳腺癌/i,
 /\bprostate (?:cancer|carcinoma)\b|前列腺癌/i,
 /\b(?:colon|colorectal|rectal) (?:cancer|carcinoma|adenocarcinoma)\b|结直肠癌|直肠癌|结肠癌/i,
 /\b(?:pancreatic|pancreas) (?:cancer|carcinoma|adenocarcinoma)\b|胰腺癌/i,
 /\b(?:gastric|stomach) (?:cancer|carcinoma|adenocarcinoma)\b|胃癌/i,
 /\b(?:hepatocellular carcinoma|liver cancer)\b|肝癌/i,
 /\b(?:ovarian|ovary) (?:cancer|carcinoma)\b|卵巢癌/i,
 /\b(?:cervical cancer|carcinoma of the cervix)\b|宫颈癌/i,
 /\b(?:bladder cancer|urothelial carcinoma)\b|膀胱癌/i,
 /\b(?:renal cell carcinoma|kidney cancer)\b|肾癌/i,
 /\b(?:glioblastoma|glioma)\b|胶质瘤/i,
 /\bmelanoma\b|黑色素瘤/i,
 /\b(?:acute|chronic) (?:myeloid|lymphoblastic|lymphocytic) leuk[ae]+mia\b|白血病/i,
 /\bmultiple myeloma\b|多发性骨髓瘤/i
];
function indexSite(ctx,rule){
 const {all,t,parts}=ctx;
 const q=rule.quote;
 if(rule.field!=='concept'||!/(?:\b(?:with|for|in|diagnosed with)\b|患者|治疗)/i.test(q)||
    /\b(?:or (?:other|any|[a-z]+ cancer)|other (?:tumors|cancers|malignancies)|any cancer|excluded|excluding|except|mixed|metastases (?:to|from)|secondary malignancy|second primary|prior malignancy|other primary|family history|previous history|various tumou?rs|multiple primary|solid tumou?rs|cancer survivors)\b|合并|转移至|第二原发|其他癌种/i.test(q+' '+all))return;
 const target=sites.filter(re=>re.test(q)),actual=sites.filter(re=>re.test(all));
 if(target.length!==1||actual.length!==1||target[0]===actual[0]||!actual[0].test(t))return;
 const re=actual[0];
 const m=parts.find(p=>p.method&&re.test(p.text)&&
    /\b(?:patients|adults|women|men|participants|subjects|people) (?:diagnosed )?with (?:[a-z0-9‐-]+ ){0,6}(?:[a-z-]+ (?:cancer|carcinoma|adenocarcinoma|myeloma)|melanoma|NSCLC|SCLC|glioblastoma)\b|患者/i.test(p.text)&&
    /\b(?:enrolled|included|recruited|treated|randomi[sz]ed|received|underwent|assigned|consecutive)\b|纳入|入组|接受/i.test(p.text)&&/\d/.test(p.text));
 if(m&&/\b(?:treatment|therapy|patients|efficacy|survival|randomi[sz]ed|in|for)\b|患者|治疗/i.test(t))return assertion(ctx,'off_topic',m);
}

// Match the focus of the review against the stated *index* condition of
// the paper. Aliases within one family can veto a mismatch, never prove one.
// This deliberately excludes symptom-only and risk-factor-only mentions.
const areas=[
 ['transplant',/\b(?:HSCT|HCT|BMT|stem[- ]cell (?:transplant\w*|graft)|bone marrow transplant\w*|hematopoietic transplant\w*|haematopoietic transplant\w*|cord blood transplant\w*|GVHD|graft.versus.host|busulfan|total body irradiation)\b|造血干细胞移植|骨髓移植|脐血移植|移植物抗宿主/i],
 ['oncology',/\b(?:cancer|carcinoma|sarcoma|melanoma|lymphoma|leuk[ae]+mia|myeloma|neoplasm|malignancy|NSCLC|SCLC|tumou?r|oncology)\b|癌|恶性肿瘤|淋巴瘤|白血病/i],
 ['cardiac',/\b(?:heart failure|heart disease|myocardial infarction|cardiac surgery|coronary (?:artery disease|bypass|revasculari[sz]ation)|atrial fibrillation|angina pectoris|cardiomyopathy|CABG|cardiovascular disease)\b|心衰|心力衰竭|冠心病|心肌梗死|心脏手术|房颤/i],
 ['lung',/\b(?:asthma|COPD|chronic obstructive pulmonary disease|bronchiectasis|cystic fibrosis|pulmonary fibrosis)\b|哮喘|慢性阻塞性肺|慢阻肺/i],
 ['endocrine',/\b(?:type [12I]+ (?:diabetes|DM)|diabetes mellitus|diabetic patients|diabetes|T2DM|T1DM|diabetic nephropathy)\b|糖尿病/i],
 ['eye',/\b(?:cataracts?|cataract surgery|glaucoma|macular degeneration|myopia|retinal detachment|dry eye disease|ocular hypertension|corneal transplantation)\b|白内障|青光眼|近视|黄斑变性|眼科手术/i],
 ['renal',/\b(?:renal failure|kidney failure|renal transplantation|kidney transplantation|chronic kidney disease|end.stage renal disease|h[ae]+modialysis|peritoneal dialysis|CKD|ESRD)\b|肾衰竭|肾移植|慢性肾病|血液透析/i],
 ['oral',/\b(?:periodontitis|dental caries|dental implants?|gingivitis|third molar (?:removal|extraction|surgery)|root canal treatment|orthodontic treatment)\b|牙周炎|龋齿|种植牙|正畸/i],
 ['orthopedic',/\b(?:(?:hip|knee|shoulder) (?:osteoarthritis|surgery|arthroplasty|replacement|fracture)|osteoarthritis|orthop[ae]+dic surgery|anterior cruciate ligament reconstruction|lumbar spinal stenosis|spinal fusion|arthroscopic surgery)\b|骨关节炎|关节置换|髋部骨折|脊柱融合/i],
 ['neurologic',/\b(?:parkinson.s disease|parkinson disease|alzheimer.s disease|alzheimer disease|stroke|cerebral infarction|epilepsy|multiple sclerosis|dementia|migraine|cerebral palsy)\b|卒中|脑梗|帕金森|阿尔茨海默|癫痫|偏头痛/i],
 ['psychiatry',/\b(?:schizophrenia|major depression|major depressive disorder|bipolar disorder|obsessive.compulsive disorder|post.traumatic stress disorder|autism spectrum disorder|anxiety disorder|psychosis)\b|精神分裂症|重度抑郁症|双相情感障碍|孤独症/i],
 ['digestive',/\b(?:appendicitis|appendectomy|ulcerative colitis|crohn.s disease|inflammatory bowel disease|irritable bowel syndrome|peptic ulcer disease|pancreatitis|cholecystectomy|gastroesophageal reflux disease)\b|阑尾炎|阑尾切除|胆囊切除|胰腺炎|溃疡性结肠炎/i],
 ['obstetric',/\b(?:pregnancy|pregnant women|caesarean section|cesarean delivery|pre.eclampsia|preeclampsia|childbirth|labou?r induction|postpartum h[ae]+morrhage)\b|妊娠|孕妇|剖宫产|分娩/i],
 ['infection',/\b(?:HIV(?:.1)?|AIDS|tuberculosis|malaria|hepatitis [BC]|COVID.19|SARS.CoV.2|influenza|pneumonia)\b|艾滋病|结核病|疟疾|新冠肺炎/i],
 ['dermatology',/\b(?:plaque psoriasis|psoriasis|atopic dermatitis|acne vulgaris|alopecia areata|chronic urticaria)\b|银屑病|特应性皮炎|荨麻疹/i],
 ['fertility',/\b(?:infertility|in vitro fertili[sz]ation|assisted reproduction|ovarian stimulation|IVF|polycystic ovary syndrome)\b|不孕症|不育症|辅助生殖/i],
 ['ent',/\b(?:otitis media|hearing loss|tonsillectomy|allergic rhinitis|chronic rhinosinusitis|tinnitus)\b|中耳炎|耳鸣|变应性鼻炎/i]
];
const index=/\b(?:patients|participants|subjects|individuals|adults|children|women|men|people|infants|persons|adolescents) (?:aged [\d –-]+ (?:years )?)?(?:with|diagnosed with|undergoing|suffering from|receiving|scheduled for|who underwent|having|affected by)\b|\b(?:patients|cases|subjects|participants) (?:who had|after)\b|入组|患者|受试者/i;
const therapy=/\b(?:treatment of|therapy for|management of|treated for|in patients with|for patients with|diagnosis of|undergoing|patients undergoing|prevention of|patients diagnosed with|efficacy of)\b|治疗|诊断|患者/i;
const co=/\b(?:comorbid\w*|co.morbid\w*|coexisting|multimorbid\w*|concurrent|complicated by|survivors of|cancer survivors|with a history|secondary to|due to|adverse (?:events|effects)|risk factors?|risk of|associated with|in addition|also had|other diseases|at risk|complications? of|side effects|history of|underlying|following treatment|or other|treatment.induced|symptoms? of|prevention of|unselected)\b|合并|伴有|并发|继发|预防|危险因素|既往/i;
function topic(ctx,rule,proposal=null){
 const {t,all,parts}=ctx;
 const q=rule.quote;
 if(rule.field!=='concept'||/\b(?:or|except|alternativ\w*|irrespective|regardless|any disease|exclude\w*|without|either|healthy volunteers)\b|或|排除|除外/i.test(q.replace(/异基因或自体|自体或异基因/g,""))||co.test(q+' '+all))return;
 const target=areas.filter(([,re])=>re.test(q));
 if(target.length!==1||target[0][1].test(all))return;
 const prefix=q.slice(0,q.search(target[0][1]));
 if(rule.op!=='contains_concept'&&!/(?:\b(?:in|with|for|undergoing|of|among|diagnosed with|suffering from|having) (?:[a-z‐-]+ ){0,5}$|纳入|患有|治疗)/i.test(prefix))return;
 // A model can point to the enrollment sentence when the title uses
 // an unfamiliar name. Require the independently coded diagnosis twice.
 const selected=proposal&&parts.find(p=>p.index===proposal.population&&p.method);
 const actual=areas.filter(([,re])=>re.test(selected?selected.text:t));
 if(target[0][0]==='transplant'&&/\b(?:stem cells?|hematolog\w*|haematolog\w*|conditioning|marrow|graft|transplant\w*|irradiation|cord blood)\b|移植|预处理|照射|干细胞/i.test(all))return;
 if(actual.length!==1||areas.filter(([,re])=>re.test(all)).length!==1)return;
 const re=actual[0][1];
 // A named condition in a title needs explicit study attribution.
 const direct=therapy.test(t)||index.test(t)||/\b(?:for|in|after|versus|vs\.?)\b/i.test(t);
 if(!direct&&!selected)return;
 const m=parts.find(p=>(!proposal||p===selected)&&p.method&&re.test(p.text)&&index.test(p.text)&&
   (p.section||/\b(?:we |enrolled|recruited|included|randomi[sz]ed|allocated|assigned|underwent|consecutive|participated)\b|本院|纳入|入组/i.test(p.text))&&
   !/\b(?:family history|controls with|cohort of controls|controls? only|subsample|selected from|screened for|suspected|accompanied by)\b/i.test(p.text));
 if(!m)return;
 // A second, actively studied condition must be corroborated by the
 // objective or the outcome, or a named index procedure plus enrollment.
 const witness=parts.find(p=>p.index!==m.index&&re.test(p.text)&&
   /\b(?:treated|treatment|efficacy|compared|outcomes?|evaluated|assessed|underwent|response|severity|reduced|improved|surgery|diagnosed|participants|patients)\b|患者|治疗|疗效/i.test(p.text));
 if(proposal){
   const result=parts.find(p=>p.index===proposal.results&&p.index>m.index&&re.test(p.text)&&/\d/.test(p.text)&&
     /\b(?:improved|reduced|response|severity|increased|decreased|achieved|died|mortality|survival|recurrence)\b|降低|升高|改善/i.test(p.text));
   if(!result||!/\b(?:randomi[sz]ed|enrolled|recruited|assigned|we included)\b|纳入|入组/i.test(m.text))return;
   return assertion(ctx,'off_topic',m,result);
 }
 if(witness)return assertion(ctx,'off_topic',...[m,witness].sort((a,b)=>a.index-b.index));
 if(therapy.test(t)&&/\b(?:randomi[sz]ed|assigned|recruited|enrolled|we included)\b|入组|纳入/i.test(m.text)&&/\d/.test(m.text))
   return assertion(ctx,'off_topic',m);
}
// This binding concerns only the condition itself. It never asserts
// that a particular study design is disallowed by a mixed protocol.
export function conditionProof(record,rule){
 if(rule.type!=='include'||rule.op!=='contains_concept'||rule.field!=='concept'||rule.mode!=='hybrid'||
    !rule.required||rule.stage!=='abstract'||rule.value!==rule.quote||rule.unit!=='')return;
 const ctx=inputs(record);
 if(!ctx||review.test(ctx.all)||!areas.some(([,re])=>rule.quote.match(re)?.[0]===rule.quote.replace(/^(?:异基因或自体|自体或异基因)/,'')))return;
 return topic(ctx,rule);
}
export function initialProof(record,rule=null){
 const ctx=inputs(record);
 if(!ctx)return;
 const obs=observation(ctx);
 if(obs)return obs;
 if(!rule)return;
 const evidence=synthesis(ctx)||laboratory(ctx);
 if(evidence)return evidence;
 if(review.test(ctx.all))return;
 if(!trial.test(ctx.all)&&/\b(?:a |single )?case report[. ]*$|(?:个案|病例)报告[。 ]*$/i.test(ctx.t)&&
    !/\b(?:participants|patients|cases|cohort|groups?|series)\b|病例系列/i.test(ctx.all))return assertion(ctx,'case');
 return indexSite(ctx,rule)??topic(ctx,rule);
}


export function verifyProposedTopic(record,rule,proposal){
 if(proposal?.reason!=='off_topic'||!proposal.methods||!proposal.population||!proposal.results||proposal.design==='unknown')return;
 const ctx=inputs(record);
 if(!ctx||review.test(ctx.all)||!ctx.parts.some(p=>p.index===proposal.methods&&p.method))return;
 return topic(ctx,rule,proposal);
}
