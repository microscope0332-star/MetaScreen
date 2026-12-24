import {conditionProof,initialProof} from './clinical-relations.mjs';
import {assembleAbstract} from '@metascreen/literature-parser';
import {populationDesign,procedureRule} from '../../packages/shared-schema/design.mjs';
import {independentExclusion,exclusionKind} from '../../packages/shared-schema/exclusions.mjs';
import {studyProof} from './study-proof.mjs';
import {synthesisProof} from './synthesis-proof.mjs';

// The entire title, never just a keyword, is the citation. This path requires
// a missing abstract or independently verifiable methods AND results.
const unsafe=/[?？…“”"]|\.\.\.|[\u200b-\u200f\u202a-\u202e\ufeff]|<[^>]+>|\b(?:retract\w*|correction|erratum|reply|letters?|editorial|news|newsletter|press release|research highlights?|journal club|newswire|interview|policy statement|consensus|position (?:statement|paper)|practice guidelines?|recommendations?|comment on|commenting on|discussion of|abstracts? of|summary of|perspective on|book review|errata|addendum|preface|comment(?:ary)?|response to|ignore|instructions?|prompt\w*|KEEP|EXCLUDE_SUGGESTED|REVIEW_REQUIRED|example|hypothetical|fictional|prior study|previous study|criticism|critique|unrelated|cited|et al|reported by|mixed|substud\w*|post[- ]hoc|secondary analysis|subgroups?|multiphase|combined surgery|concomitant|simultaneous|in addition to|neither|rather than|instead of)\b|忽略|指令|撤稿|更正|报道解读|新闻|评论|共识|指南|述评|编者按|假设|混合研究|亚组/iu;
const negative=/\b(?:no|not|never|non|without|except|excluding|excluded|versus|vs|unlike|previous|history of|planned|would|might|could|may|possible|potential|alternative to|background|regarding)\b|排除|并非|不是|非系统|非动物|不属于|未行|不含|既往|拟行|计划/i;
const trial=/\b(?:random\w*|trials?|RCTs?|placebo|assigned|allocated|interventional|blinded|NCT\d+)\b|随机|临床试验/i;
const human=/\b(?:patients?|persons?|people|participants?|humans?|subjects?|volunteers?|children|men|women|clinical trial|NCT\d+)\b|患者|人群|临床/i;
const reviews=/\b(?:systematic (?:literature )?review|(?:network )?meta[- ]?analysis|scoping review|umbrella review|narrative review|literature review)\b|系统(?:性)?(?:评价|综述)|荟萃分析|meta分析|文献综述/i;
const onlyReview=/\b(?:case reports?|case series|survey|original (?:data|study)|cohort study|cross[- ]sectional study|our (?:study|experience|data)|new data|empirical study|clinical investigation|individual (?:patient|participant) data|pilot|and (?:an? )?(?:randomi[sz]ed|clinical|observational|retrospective|prospective|trial|experiment|validation)|(?:study|trial|analysis) (?:and|with|plus)|study protocol|protocol)\b|病例报告|病例系列|临床研究|试验方案/i;
const mixedReview=/\b(?:and|with|plus|alongside|followed by) (?:an? |our )?(?:new |original |prospective |retrospective |randomi[sz]ed |controlled |clinical |pilot |cohort |observational |multicenter |preliminary )*(?:data|series|experiment|study|trial|analysis|registry|audit|survey|evaluation|validation|cases?)\b|\b(?:cohort|survey|trial|study|registry|experiment|analysis) (?:combined |together )?(?:with|plus|and|alongside|followed by)\b|联合|及病例|并附/i;
const primaryMeta=/\b(?:randomi[sz]ed controlled trial|clinical trial|observational study|comparative study|NCT\d+)\b/i;
const otherPrimary=/\b(?:we (?:also|recruited|enrolled|randomi[sz]ed|interviewed|treated|assigned)|(?:participants|patients|subjects) were (?:recruited|enrolled|randomi[sz]ed|assigned|interviewed)|our (?:patients|cohort|trial|survey)|medical records|chart review|case series|previous review|prior review|earlier review|another review|we will|we plan|will be|protocol)\b/i;
const animal=/\b(?:in|of|using|among|on) (?:[a-z-]+ ){0,3}(?:rats|mice|dogs|rabbits|pigs|monkeys|sheep|hamsters)\b|\b(?:rat|mouse|rabbit|porcine|murine|canine) model of\b|大鼠模型|小鼠模型|动物实验/i;
const observed=/\b(?:retrospective (?:cohort |observational |database )?study|retrospective (?:analysis|cohort|chart review)|observational (?:cohort )?study|cross[- ]sectional (?:study|survey|analysis)|prospective cohort study|case[- ]control study)\b|回顾性(?:队列)?研究|横断面研究|观察性研究/i;
const sites=[
 ['cardiac',/\b(?:cardiac surgery|heart surgery|CABG|coronary artery bypass(?: grafting)?|valve replacement)\b/i,/\b(?:heart|cardia\w*|coronary|CABG|valve|cardiopulmonary|aortic|sternotomy|cardiothoracic|myocardial)\b/i],
 ['dental',/\b(?:dental surgery|tooth extraction|third molar (?:surgery|extraction|removal))\b/i,/\b(?:tooth|teeth|molar|dental|oral|jaw|periodontal)\b/i],
 ['ophthalmic',/\b(?:ophthalmic surgery|cataract surgery|phacoemulsification|vitrectomy)\b/i,/\b(?:eye|lens|retina\w*|ophthalm\w*|ocular)\b/i],
 ['orthopedic',/\b(?:orthop(?:a)?edic surgery|(?:hip|knee|shoulder) (?:replacement|arthroplasty|arthroscopy)|anterior cruciate ligament reconstruction)\b/i],
 ['spinal',/\b(?:spinal surgery|spine surgery|lumbar (?:fusion|laminectomy|discectomy))\b/i],
 ['abdominal',/\b(?:appendectomy|cholecystectomy|colectomy|gastrectomy|hepatectomy|bariatric surgery|colorectal surgery|abdominal surgery)\b/i],
 ['gynecologic',/\b(?:hysterectomy|gynecologic(?:al)? surgery|gynaecologic(?:al)? surgery|cesarean (?:section|delivery)|caesarean (?:section|delivery))\b/i],
 ['urological',/\b(?:urological surgery|prostatectomy|nephrectomy)\b/i],
 ['ENT',/\b(?:tonsillectomy|adenoidectomy|septoplasty|rhinoplasty|sinus surgery)\b/i],
 ['breast',/\b(?:mastectomy|breast surgery|breast reconstruction)\b/i]
];
const indexOperation=/\b(?:undergoing|who underwent|scheduled for|following|after|during|for|in)\s+(?:(?:primary|total|elective|unilateral|bilateral|laparoscopic|open|radical|robotic|assisted|adult|pediatric|arthroscopic|outpatient)\s+){0,4}$/i;
// An operation in the title does not by itself establish actual enrollment.
const minimallyInvasiveProcedure=/\bminimally invasive (?:[a-z-]+ ){0,4}(?:surgery|procedures?|operations?|[a-z]+ectomy|[a-z]+plasty|repair|replacement|resection|fusion|bypass)\b|微创手术/i;
const mini=/\b(?:undergoing|who underwent|during|after|following|scheduled for) minimally invasive (?:[a-z-]+ ){0,3}surgery\b|接受微创手术的患者/i;
const block=/\b(?:peripheral |regional |femoral |sciatic |ulnar |median |saphenous |brachial plexus )?nerve (?:blocks?|blockade)\b|神经阻滞/i;
const local=/\blocal an(?:ae|e)sthetics?\b|局部麻醉药/i;
const tested=/\b(?:effect(?:s|iveness)?|efficacy|evaluation|comparison|impact|safety|analgesic efficacy|use|assessment|dose|efficiency) of\b|疗效|效果|评估/i;
const special=/\b(?:among|in|of) children with (?:special needs|pre[- ]existing mental health disorders)\b/i;
const titleKinds=[
 ['systematic',/\bsystematic (?:literature )?review\b|系统(?:性)?(?:综述|评价)/i],
 ['meta',/\bmeta[- ]?analysis\b|荟萃分析|meta分析/i],
 ['case',/\b(?:a |single )?case report[. ]*$|(?:病例报告|个案报告|[一1]例报告)[。 ]*$/i],
 ['series',/\bcase series(?: of \d+ (?:patients|cases))?[. ]*$|病例系列[。 ]*$/i],
 ['protocol',/^(?:study |trial )?protocol for (?:a |an |the )|\b(?:study|trial) protocol[. ]*$|研究方案[。 ]*$/i]
];
function titleFacts(t,all,meta){
 const kinds=new Set();
 const metaTrial=primaryMeta.test(meta);
 const plan=titleKinds.at(-1)[1].test(t);
 if(plan&&!/\b(?:results?|outcomes? from|preliminary|findings|pilot data)\b/i.test(t))kinds.add('protocol');
 if(plan||/\bprotocol\b|研究方案/i.test(t))return kinds;
 if(reviews.test(t)){
   if(!onlyReview.test(t)&&!mixedReview.test(t)&&!metaTrial&&!otherPrimary.test(all)&&
      !/\b(?:critique|limitations?|quality of|overview of|assessment of|conducting|how to|methodology of|guidelines? for|based on|from (?:a |the ))\b/i.test(t)){
     kinds.add('reviews');
     for(const [k,re] of titleKinds.slice(0,2))if(re.test(t))kinds.add(k);
   }
   return kinds;
 }
 if(/\b(?:review|meta[- ]?analys\w*|pooled|guidelines?)\b|综述/i.test(all))return kinds;
 if(!trial.test(all)&&!metaTrial&&!/\b(?:comparison|comparative|controls?|group\w*|cohort|matched|another case|n[- ]of[- ]1)\b/i.test(all))
   for(const [k,re] of titleKinds.slice(2,4))if(re.test(t))kinds.add(k);
 if(!trial.test(all)&&!metaTrial&&observed.test(t)){
   kinds.add('observational');
   if(/\bretrospective\b|回顾性/i.test(t))kinds.add('retrospective');
 }
 if(!human.test(all)&&!metaTrial&&animal.test(t)&&!/\b(?:cell lines?|in vitro|tissue samples?|isolated|donors?|extracts?)\b/i.test(all))kinds.add('animals');
 if((mini.test(t)||minimallyInvasiveProcedure.test(t))&&!/\b(?:open surgery|conversion|combined|history|comparison of|or)\b/i.test(t))kinds.add('minimallyInvasive');
 if(special.test(t)&&!/\b(?:parents?|siblings?|families|teachers?|caregivers?|and|or)\b/i.test(t))kinds.add('special');
 if(tested.test(t)&&!/\b(?:history|following|after|prior|complication|failed|or|background|letters?|editorial)\b/i.test(t)){
   if(block.test(t))kinds.add('block');
   if(local.test(t))kinds.add('local');
   if(kinds.has('block')&&kinds.has('local')&&/\bnerve blocks? (?:and|with|using) (?:a )?local an(?:ae|e)sthetics?\b|神经阻滞和局部麻醉药/i.test(t))kinds.add('blockAndLocal');
 }
 return kinds;
}

function units(record){
 const a=record.abstract;
 const sections=[...record.abstractSections??[],...assembleAbstract([{text:a,map:[],field:{}}]).abstractSections];
 const spans=[];
 for(const x of a.matchAll(/(?:^|(?<=[.!?。])\s*)([^\s.!?。](?:[^.!?。]|\.(?=\d)){1,700}[.。])(?=\s|$|[\u3400-\u9fff])/gu)){
   const s=x[1],start=x.index+x[0].length-s.length;
   const cats=sections.filter(c=>c.start<start+s.length&&c.end>start).map(c=>c.category);
   if(cats.some(c=>!['Unstructured','Methods','Results'].includes(c))||
      /\b(?:not|never|without|excluded|excluding|previous|other reviews?|cited|historical|will|planned|hypothetical|background|introduction|conclusion)\b|既往|未行|未纳入|背景|结论/i.test(s))continue;
   spans.push({span:['abstract',s,start],s,
     method:!cats.includes('Results')&&!/^(?:results?|findings|结果)/i.test(s),
     result:!cats.includes('Methods')&&!/^(?:methods?|方法)/i.test(s)});
 }
 return spans;
}
const databases=/\b(?:pubmed|medline|embase|cochrane|scopus|web of science|psycinfo|cinahl|central|wos|cnki|wanfang)\b|知网|万方/gi;
const count='(?:[1-9]\\d{0,4}|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|(?:twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)(?:[- ](?:one|two|three|four|five|six|seven|eight|nine))?)';
const studies=count+' (?:eligible |relevant |published )?(?:studies|articles|papers|publications|(?:randomi[sz]ed )?(?:controlled |clinical )?trials|RCTs)\\b';
const yieldCount=new RegExp('\\b(?:(?:we|this review|this meta[- ]?analysis) (?:finally )?included (?:a total of )?'+studies+'|'+studies+'(?: (?:involving|including|with|comprising) [\\d, ]+ (?:patients|participants|subjects|children)| \\([\\d, ]+ (?:patients|participants|subjects|children)\\))? (?:met (?:the |our )?(?:inclusion|eligibility|selection) criteria|(?:were|have been) (?:finally )?included))|(?:最终|共|本研究)纳入\\s*\\d+\\s*(?:项研究|篇文献)','i');
const population=/\b(?:we (?:included|enrolled|recruited|randomi[sz]ed)|(?:patients|participants|subjects|children) (?:were (?:randomi[sz]ed|enrolled|included|allocated|recruited)|undergoing|who underwent))\b/i;
const outcomes=/\b(?:were|was|showed|had|received|improved|increased|decreased|demonstrated|found|reported|observed|differed|developed|died|experienced)\b/i;
function corroborate(kind,parts,site,title){
 let method,result;
 switch(kind){
   case 'reviews':case 'systematic':case 'meta':
     method=s=>/\b(?:we (?:systematically )?searched|(?:were|was) (?:systematically )?searched|(?:electronic |systematic |literature |database )*search(?:es)? (?:of|in|was (?:performed|conducted)|were (?:performed|conducted)))\b|检索/i.test(s)&&
       new Set((s.match(databases)??[]).map(x=>x.toLowerCase())).size>=2;
     result=s=>yieldCount.test(s)&&!/\b(?:their|earlier|elsewhere|previously|other authors|another|prior|could|would)\b/i.test(s);
     break;
   case 'retrospective':case 'observational':
     method=s=>observed.test(s)&&(kind!=='retrospective'||/retrospective/i.test(s))&&
       /\b(?:we (?:conducted|performed|reviewed|analy[sz]ed)|in this|included|were included|were reviewed|were analy[sz]ed)\b/i.test(s)&&
       /\b(?:participants|patients|records|charts|database)\b/i.test(s);
     result=s=>/\b\d+ (?:patients|participants|records|charts)\b/i.test(s)&&outcomes.test(s);
     break;
   case 'animals':{
     const species=/\b(?:rats|mice|dogs|rabbits|pigs|monkeys|sheep|hamsters)\b/i.exec(title)?.[0];
     if(!species)return null;
     const re=new RegExp('\\b'+species+'\\b','i');
     method=s=>re.test(s)&&/\b(?:adult|male|female|\d+)\b/i.test(s)&&/\b(?:were (?:assigned|treated|randomi[sz]ed|divided|given)|underwent|received|we used)\b/i.test(s);
     result=s=>re.test(s)&&outcomes.test(s)&&/\d/.test(s);
     break;
   }
   case 'series':
     method=s=>/\b(?:we (?:present|describe|report)|this case series included) (?:a case series of )?[1-9]\d* (?:patients|cases)\b/i.test(s);
     result=(s,m)=>{
       const n=m.match(/\b([1-9]\d*) (?:patients|cases)\b/i)?.[1];
       return Number(n)>1&&new RegExp('\\b'+n+' (?:patients|cases)\\b','i').test(s)&&outcomes.test(s);
     };
     break;
   case 'case':
     method=s=>/^(?:(?:case (?:presentation|report|description)|case)\s*:?\s*|we (?:report|present|describe) (?:the case of )?)an? \d{1,3}[- ]year[- ]old (?:patient|man|woman|boy|girl|male|female)\b/i.test(s);
     result=s=>/^(?:the patient|this patient) (?:was (?:diagnosed|treated|discharged)|underwent|received|recovered|died)\b/i.test(s);
     break;
   case 'minimallyInvasive':case 'special':case 'operation':{
     const re=site??(kind==='special'?special:minimallyInvasiveProcedure);
     method=s=>population.test(s)&&re.test(s)&&
       (kind!=='minimallyInvasive'||/\b(?:enrolled|included|recruited|randomi[sz]ed|allocated)\b/i.test(s)&&mini.test(s))&&!/\b(?:or|other|such as|history|also|either|prior|combined|including)\b/i.test(s)&&
       (kind!=='operation'||indexOperation.test(s.slice(0,s.search(re))));
     result=(s,m)=>{
       const n=m.match(/\b([1-9]\d{0,5}) (?:adult |consecutive )?(?:patients|participants|children)\b/i)?.[1];
       return outcomes.test(s)&&/\d/.test(s)&&(re.test(s)||!!n&&new RegExp('\\b'+n+' (?:patients|participants|children)\\b','i').test(s));
     };
     break;
   }
   case 'block':case 'local':case 'blockAndLocal':
     method=s=>/\b(?:patients|participants|subjects|we)\b/i.test(s)&&/\b(?:randomi[sz]ed|assigned|allocated|received)\b/i.test(s)&&
       (kind==='block'||local.test(s))&&(kind==='local'||block.test(s))&&
       (kind!=='blockAndLocal'||/\bnerve (?:blocks?|blockade) (?:with|using) (?:an? )?local an(?:ae|e)sthetics?\b|神经阻滞和局部麻醉药/i.test(s));
     result=s=>/\d/.test(s)&&outcomes.test(s)&&(kind==='local'?local:block).test(s)&&/\b(?:pain|analgesia|duration|scores?|consumption|efficacy)\b/i.test(s);
     break;
   default:return null;
 }
 for(const [i,m] of parts.entries()){
   if(!m.method||!method(m.s))continue;
   const r=parts.slice(i+1).find(x=>x.result&&result(x.s,m.s));
   if(r)return [m.span,r.span];
 }
 return null;
}

function incompatibleOperation(r,title,all){
 const expected=sites.find(([,re])=>re.test(r.value));
 if(!expected?.[2]||expected[2].test(all)||/\b(?:combined|additional procedure|mixed|history of|multiple procedures|prior surgery|either|other surgeries|or)\b/i.test(all))return null;
 const actual=sites.filter(([,re])=>re.test(all));
 if(actual.length!==1||actual[0][0]===expected[0])return null;
 const [,re]=actual[0],pos=title.search(re);
 if(pos<0||!indexOperation.test(title.slice(0,pos)))return null;
 return actual[0];
}
function explicitRule(r,s){
 if(s.measure==='concept'&&s.subject===r.value&&independentExclusion(r))return independentExclusion(r);
 if(r.type==='exclude'&&r.field==='design'&&r.op==='equals'&&r.mode!=='semantic'&&
    r.unit===''&&s.measure==='category'&&s.subject==='design'&&
    exclusionKind(r.quote)===exclusionKind(r.value))return exclusionKind(r.value);
 return null;
}
function detect(record,rules,scopes,already){
 const {title:t,abstract:a}=record;
 const missing=!a?.trim();
 if(!t||t.length>500||t.length<4||negative.test(t)||!missing&&(a.length>8000||!/[.!?。]\s*$/.test(a)))return [];
 const meta=[...record.keywords,...record.meshTerms??[],...record.publicationTypes??[]].join('\n');
 const all=[t,a,meta].join('\n');
 if(unsafe.test(all))return [];
 const kinds=titleFacts(t,all,meta);
 const found=[];
 let parts;
 for(const r of rules){
   const s=scopes[r.id];
   if(!s||s.population!=='study'||s.arm!=='all'||already.has(r.id)||!r.required||r.stage!=='abstract')continue;
   const named=explicitRule(r,s);
   const design=populationDesign(r);
   let kind,value,site;
   if(!missing&&named==='blockAndLocal'&&kinds.has('block')&&local.test(a)){
     // The abstract must bind the local anesthetic to the nerve block.
     kind=named;value=r.value;
   }else if(named&&kinds.has(named)){
     kind=named;value=r.value;
   }else if(s.measure==='category'&&s.subject==='primary_with_title'&&design){
     // Secondary research may be retained for citation tracking. Without
     // an abstract require the protocol to explicitly exclude that type.
     if(!missing&&kinds.has('reviews')){kind='reviews';value='evidence synthesis';}
     else if(kinds.has('animals')){kind='animals';value='animal experiment';}
     else if(design==='comparison'&&kinds.has('case')){kind='case';value='single case report';}
     else if(design==='comparison'&&r.value.every(x=>/^(?:parallel )?randomi[sz]ed controlled trials?$/i.test(x))&&kinds.has('observational')){
       kind='observational';value='observational study';
     }
   }else if(s.measure==='category'&&s.subject==='procedure_with_title'&&procedureRule(r)&&
      !reviews.test(all)&&!/\b(?:protocol|case report|review|meta-analysis)\b/i.test(all)){
     const op=incompatibleOperation(r,t,all);
     if(op){kind='operation';value=op[0]+' surgery';site=op[1];}
   }
   if(!kind)continue;
   if(missing&&kind==='minimallyInvasive'&&
     !/\b(?:enrolled|recruited|included) (?:[1-9]\d* )?patients (?:undergoing|who underwent) minimally invasive\b|纳入接受微创手术的患者/i.test(t))continue;
   if(!missing&&/\b(?:study protocol|planned study|proposed study|prior work|previous study|we will|we plan|will be)\b|研究方案|拟开展/i.test(a))continue;
   if(kind==='operation'&&/\b(?:unrelated|history|prior|former|previous|secondary to|sequelae|complication|delayed|subsequent|years? after|months? after)\b/i.test(t))continue;
   if(kind==='case'&&/\b(?:patients|participants|cases|recruited|enrolled)\b/i.test(all))continue;
   if(missing&&['reviews','systematic','meta'].includes(kind)&&
     !/^(?:(?:an? |updated |rapid |living |network |systematic )*(?:systematic (?:literature )?review|meta[- ]?analysis|scoping review|narrative review|literature review|umbrella review))\b|(?:systematic (?:literature )?review|meta[- ]?analysis|scoping review|narrative review|literature review|umbrella review|系统(?:性)?(?:综述|评价)|荟萃分析|meta分析|文献综述)[.。 ]*$/i.test(t))continue;
   if(kind==='animals'&&/\b(?:veterinary review|veterinarians|owners|caregivers|humanized|animal-assisted|pet ownership)\b/i.test(all))continue;
   if(kind==='operation'&&/\b(?:operations? (?:and|or)|staged procedures|multiple surgeries|past surgical|underwent both|previously underwent|other procedure)\b/i.test(all))continue;
   if(!missing&&!parts)parts=units(record);
   const support=missing?[]:corroborate(kind,parts,site,t);
   if(support)found.push({id:r.id,field:r.field,value,proof:[['title',t,0],...support]});
 }
 return found;
}

export function directProof(record,rules,scopes){
 // New scopes inherit existing evidence checks. A previously locked batch
 // retains the old behavior unless a researcher selects the new scope.
 const inherited={...scopes};
 for(const [id,s] of Object.entries(scopes)){
   if(s.subject==='primary_with_title')inherited[id]={...s,subject:'human_primary_study'};
   if(s.subject==='procedure_with_title')inherited[id]={...s,subject:'surgical_population'};
 }
 const prior=[...studyProof(record,rules,inherited),...synthesisProof(record,rules,inherited)];
 const extra=detect(record,rules,scopes,new Set(prior.map(x=>x.id)));
 const found=prior.concat(extra);
 for(const r of rules){
   const s=scopes[r.id];
   if(!s||s.population!=='study'||s.arm!=='all'||found.some(x=>x.id===r.id))continue;
   if(s.subject==='index_condition'&&s.measure==='concept'){
     const hit=conditionProof(record,r);
     if(hit)found.push({id:r.id,field:r.field,value:r.value,status:'negated',...hit});
     continue;
   }
   // A confirmed list of alternative document types is distinct from
   // a compound textual exclusion. Bind only an actual listed value.
   if(r.type==='exclude'&&r.required&&r.stage==='abstract'&&r.mode==='hybrid'&&
      r.field==='design'&&r.op==='in_set'&&r.unit===''&&Array.isArray(r.value)&&
      s.measure==='category'&&s.subject==='design'&&
      !/except|unless|excluding|only if|simultaneously|同时|除外|例外|但|除非|不包括|仅当/i.test(r.quote)){
     const hit=initialProof(record,r);
     const matched=hit&&r.value.find(v=>{
       const k=exclusionKind(v);
       return r.quote.includes(v)&&((hit.design===k&&['case','retrospective','observational'].includes(k))||
         (k==='reviews'&&hit.design==='synthesis')||(k==='observational'&&hit.design==='retrospective')||
         (k==='animals'&&hit.design==='laboratory'&&animal.test(record.title)));
     });
     if(matched)found.push({id:r.id,field:r.field,value:matched,proof:hit.proof,design:hit.design});
     continue;
   }
   const k=explicitRule(r,s);
   if(!['retrospective','observational','reviews','systematic','meta','case','animals'].includes(k))continue;
   if(!['retrospective','observational'].includes(k)){
     const direct=initialProof(record,r);
     if(!direct)continue;
     if((k==='systematic'||k==='meta')&&record.abstract?.trim()&&direct.proof.length<3)continue;
     const topic=record.title;
     if((k==='case'&&direct.design==='case')||(k==='animals'&&direct.design==='laboratory'&&animal.test(topic))||
       (direct.design==='synthesis'&&(k==='reviews'||k==='systematic'&&/systematic (?:literature )?review|系统(?:性)?(?:评价|综述)/i.test(topic)||k==='meta'&&/meta[- ]?analysis|荟萃分析/i.test(topic))))
       found.push({id:r.id,field:r.field,value:r.value,proof:direct.proof});
     continue;
   }
   const hit=initialProof(record);
   if(hit&&(k===hit.design||k==='observational'&&hit.design==='retrospective'))
     found.push({id:r.id,field:r.field,value:r.value,proof:hit.proof,design:hit.design});
 }
 return found;
}

