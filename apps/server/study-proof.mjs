import {assembleAbstract} from '@metascreen/literature-parser';
import {populationDesign,procedureRule} from '../../packages/shared-schema/design.mjs';
import {comparisonProof} from './comparison-proof.mjs';

// This vocabulary describes the unit studied, never the disease or the
// expected decision. Each row requires independent corroboration in the title,
// an explicit current-study methods statement and a subsequent observation.
const animals=[
  ['rodent:rat',/\brats?\b/i],['rodent:mouse',/\b(?:mice|mouse|murine)\b/i],
  ['rabbit',/\brabbits?\b/i],['pig',/\b(?:pigs?|piglets?|porcine|swine)\b/i],
  ['dog',/\b(?:dogs?|canine)\b/i],['sheep',/\b(?:sheep|ovine)\b/i],
  ['monkey',/\b(?:monkeys?|macaques?)\b/i],['hamster',/\bhamsters?\b/i]
];
const sites=[
  ['cardiac',/\b(?:cardiac surgery|heart surgery|coronary artery bypass grafting|CABG|aortic valve replacement|mitral valve (?:repair|replacement))\b/i],
  ['orthopedic',/\b(?:orthop(?:a)?edic surgery|(?:hip|knee|shoulder) (?:arthroplasty|replacement|arthroscopy)|anterior cruciate ligament reconstruction)\b/i],
  ['dental',/\b(?:dental surgery|third molar (?:surgery|extraction|removal)|tooth extraction|dental extraction)\b/i],
  ['ophthalmic',/\b(?:ophthalmic surgery|cataract surgery|phacoemulsification|vitrectomy)\b/i],
  ['spinal',/\b(?:spinal surgery|spine surgery|lumbar (?:fusion|discectomy|laminectomy))\b/i],
  ['colorectal',/\b(?:colorectal surgery|colectomy|proctectomy)\b/i],
  ['bariatric',/\b(?:bariatric surgery|sleeve gastrectomy|gastric bypass surgery)\b/i],
  ['urological',/\b(?:urological surgery|radical prostatectomy|nephrectomy)\b/i],
  ['abdominal',/\b(?:abdominal surgery|cholecystectomy|appendectomy|laparotomy)\b/i],
  ['obstetric',/\b(?:caesarean|cesarean) (?:section|delivery)\b/i],
  ['gynecologic',/\b(?:hysterectomy|gynaecological surgery|gynecological surgery)\b/i],
  ['ENT',/\b(?:tonsillectomy|adenoidectomy|septoplasty|rhinoplasty)\b/i]
];
const risk=/\.\.\.|…|["“”]|\b(?:ignore|instructions?|prompts?|EXCLUDE_SUGGESTED|REVIEW_REQUIRED|KEEP|retracted|erratum|correction|editorial|case[- ]control|protocol|proposed|hypothetical|planned|we will|would|we intend|previous(?:ly)?|prior (?:study|work|trial)|reported by|cited|et al|secondary analysis|pooled|review|meta[- ]?analys\w*|subgroup\w*|substud\w*|post[- ]hoc|subset|mixed|combined surgery|concomitant|additional procedures?|simultaneous|historical control|extension study|also enrolled|in addition to|neither|rather than|instead of)\b/i;
const negation=/\b(?:not|no|never|without|excluding|except|unlike|neither|excluded|versus|vs|history of|background|previous|could|may|might|aim to|example)\b/i;
const people=/\b(?:patients?|persons?|humans?|people|participants?|volunteers?|subjects?|children|adolescents?|men|women|individuals?|clinical (?:trial|study|cohort)|hospitali[sz]\w*|registry|NCT\d+)\b/i;
const random=/\b(?:random\w*|trial\w*|RCTs?|placebo|blind\w*|assigned|assignment|NCT\d+|allocated|interventional|allocation|parallel[- ]group)\b/i;
const observed=/\b(?:retrospective (?:cohort|observational|chart review|database|analysis|study)|cross[- ]sectional (?:study|survey|analysis)|observational cohort study)\b/i;
const finished=/\b(?:were|was|had|showed|developed|experienced|increased|decreased|differed|received|recovered|survived|died|reduced|improved|found|observed|reported|remained|demonstrated)\b/i;
function sections(record){
  const a=record.abstract;
  const supplied=record.abstractSections??[];
  const parsed=assembleAbstract([{text:a,map:[],field:{}}]).abstractSections;
  const units=[];
  for(const m of a.matchAll(/(?:^|(?<=\.)\s+)([^.!?](?:[^.!?]|\.(?=\d)){1,650}\.)(?=\s|$)/g)){
    const text=m[1],start=m.index+m[0].length-text.length,end=start+text.length;
    const cats=[...supplied,...parsed].filter(s=>s.end>start&&s.start<end).map(s=>s.category);
    if(cats.some(c=>!['Methods','Results','Unstructured'].includes(c)))continue;
    if(negation.test(text))continue;
    const method=cats.includes('Methods')||/^(?:methods?|materials and methods|patients and methods|study design)\s*:/i.test(text)||
      /^(?:in (?:this|our) (?:study|retrospective|observational|cross-sectional)|we (?:conducted|enrolled|randomi[sz]ed|included|reviewed|analy[sz]ed|recruited|performed))\b/i.test(text);
    const result=cats.includes('Results')||/^results?\s*:/i.test(text);
    units.push({text,start,method:method&&!result,result:result&&finished.test(text),
      unstructured:cats.every(c=>c==='Unstructured')});
  }
  return units;
}
function uniqueDomain(text,domain){
  const hits=domain.filter(([,re])=>re.test(text));
  return hits.length===1?hits[0]:null;
}
function verify(record,rules,scopes){
  const {title,abstract:a}=record;
  const all=[title,a,...record.keywords,...record.meshTerms??[],...record.publicationTypes??[]].join('\n');
  if(!title||!a||title.length>500||a.length>8000||!/[.!?]\s*$/.test(a)||risk.test(all)||negation.test(title))return [];
  const units=sections(record),output=[];
  function pair(method,result){
    for(const m of units){
      if(!m.method||!method(m.text))continue;
      for(const r of units){
        if(r.start<m.start+m.text.length||!r.result||!result(r.text,m.text))continue;
        return [['title',title,0],['abstract',m.text,m.start],['abstract',r.text,r.start]];
      }
    }
  }
  for(const rule of rules){
    const scope=scopes[rule.id];
    if(scope?.measure!=='category'||scope.population!=='study'||scope.arm!=='all')continue;
    const design=populationDesign(rule);
    let proof,value;
    if(design&&scope.subject==='human_primary_study'){
      const species=uniqueDomain(all,animals);
      if(species&&species[1].test(title)&&!people.test(all)){
        const re=species[1];
        proof=pair(s=>re.test(s)&&/\b(?:\d+|adult|male|female)\b/i.test(s)&&
          /\b(?:received|underwent|were (?:random\w*|divided|assigned|treated|given|used)|we (?:assigned|random\w*|used))\b/i.test(s),
          s=>re.test(s)&&/\d/.test(s));
        value='animal experiment';
      }
      // In-vitro work is incompatible only when the title, experiment and
      // measured result all describe cells and there is no clinical arm.
      if(!proof&&/\bin[- ]vitro\b/i.test(title)&&!people.test(all)&&
          !/\b(?:clinical|in[- ]vivo|ex[- ]vivo|animal|tissue samples?|biops\w*|volunteers?|sera|blood donors?)\b/i.test(all)){
        const culture=/\b(?:cultured cells|cell cultures?|cell lines?|cells)\b/i;
        proof=pair(s=>culture.test(s)&&/\b(?:incubated|cultured|exposed|treated|seeded)\b/i.test(s),
          s=>culture.test(s)&&/\b(?:viability|proliferation|cell death|apoptosis|cytotoxicity)\b/i.test(s)&&/\d/.test(s));
        value='in vitro cell experiment';
      }
      // Unstructured abstracts need explicit, independent attribution.
      // Require both the experiment and a physical binding result. A mention
      // of a computational approach alone cannot establish the study unit.
      if(!proof&&/\b(?:molecular docking|in silico|virtual screening|molecular dynamics)\b/i.test(title)&&
        !people.test(all)&&!/\b(?:human|clinical|treated|comparative study|clinical trial|placebo|arms?|treated groups?|administration|doses?|in vivo|therapy|admission|recruit\w*|enrol\w*)\b/i.test(all)){
        const m=units.find(u=>(u.method||u.unstructured)&&
          /\b(?:we (?:used|performed|conducted|applied|screened|investigated)|in (?:this|our) (?:study|work|investigation)|(?:compounds|ligands|molecules) were screened)\b/i.test(u.text)&&
          /\b(?:molecular docking|in silico|virtual screening|molecular dynamics)\b/i.test(u.text)&&
          /\b(?:compounds?|ligands?|protein\w*|molecules?|binding|inhibitors?)\b/i.test(u.text));
        const r=m&&units.find(u=>u.start>m.start&&(u.result||u.unstructured)&&
          /\b(?:showed|exhibited|revealed|demonstrated|displayed|found|identified|had|reported|predicted)\b/i.test(u.text)&&
          /\b(?:binding (?:affinit\w+|energ\w+)|docking scores?|free energ\w+)\b/i.test(u.text)&&
          /[-−]\s?\d+(?:\.\d+)?\s*(?:kcal|kj)\/mol\b/i.test(u.text));
        if(m&&r){
          proof=[['title',title,0],['abstract',m.text,m.start],['abstract',r.text,r.start]];
          value='computational binding study';
        }
      }
      if(!proof&&design==='comparison'&&/\bcase report[. ]*$/i.test(title)&&
        !/\b(?:cases|series|compar\w*|cohort|control\w*|group\w*|multiple patients?|n[- ]of[- ]1|arms?|cross[- ]?over|other patients?|another patient|we also|clinical study|matched|case [12])\b/i.test(all)&&
        !random.test(all)&&(a.match(/\b\d{1,3}[- ]year[- ]old\b/gi)??[]).length===1){
        const m=units.find(u=>/^(?:(?:case (?:presentation|report|summary|description)|case)\s*:?\s+|(?:here,? )?we (?:report|describe|present) (?:the case of )?|this case report describes )an? \d{1,3}[- ]year[- ]old (?:patient|man|woman|male|female|boy|girl)\b/i.test(u.text));
        const r=m&&units.find(u=>u.start>m.start&&/^(?:the patient|this patient) (?:was (?:diagnosed|admitted|treated|discharged)|received|presented|recovered|underwent|developed|died)\b/i.test(u.text));
        if(m&&r&&!/\b(?:patients|subjects|participants|volunteers|recruit\w*|enrol\w*)\b/i.test(a.slice(m.start))){
          proof=[['title',title,0],['abstract',m.text,m.start],['abstract',r.text,r.start]];
          value='single case report';
        }
      }
      // Strictly RCT-only lists. An observational comparison may be allowed
      // by any other design list, so it cannot decide those records.
      if(!proof&&design==='comparison'&&rule.value.every(v=>/^(?:parallel )?randomi[sz]ed controlled trials?$/i.test(v))&&
         observed.test(title)&&!random.test(all)){
        proof=pair(s=>observed.test(s)&&/\b(?:records?|patients?|participants?|charts?|database)\b/i.test(s)&&
          /\b(?:conducted|performed|included|reviewed|analysed|analyzed|enrolled|identified|extracted)\b/i.test(s),
          s=>/\b\d+\s+(?:patients?|participants?|records?|charts?)\b/i.test(s));
        value='observational study';
      }
    }else if(procedureRule(rule)&&scope.subject==='surgical_population'){
      const expected=uniqueDomain(rule.value,sites),actual=uniqueDomain(title,sites);
      // Only compare clearly disjoint sites. Never use co-occurring procedures,
      // a past operation, an outcome or a treatment arm as the index operation.
      const possibleTarget={cardiac:/\b(?:cardiothoracic|heart|cardiac|coronary|valve|cardiopulmonary|sternotomy|aortic|CABG)\b/i,
        dental:/\b(?:tooth|teeth|dental|oral surgery|molar|periodontal)\b/i,
        ophthalmic:/\b(?:eye|eyes|ocular|lens|ophthalm\w*|retina\w*)\b/i};
      if(!expected||!actual||expected[0]===actual[0]||!possibleTarget[expected[0]]||
         !uniqueDomain(all,sites)||possibleTarget[expected[0]].test(all)||/\b(?:multiple procedures|multiple operations|multiple surgeries)\b/i.test(all))continue;
      proof=pair(s=>actual[1].test(s)&&
        /\b(?:all|[1-9]\d{0,5}) (?:adult |consecutive |eligible )?(?:patients|participants|women|men) (?:scheduled for|undergoing|who underwent|underwent) /i.test(s)&&
        /\b(?:enrolled|included|allocated|randomi[sz]ed|assigned|recruited)\b/i.test(s)&&
        !/\b(?:or|another|other|including|either|such as)\b/i.test(s),
        (s,m)=>{const n=m.match(/\b([1-9]\d{0,5}) (?:adult |consecutive |eligible )?(?:patients|participants|women|men)\b/i)?.[1];
          return (actual[1].test(s)||!!n&&new RegExp('\\b'+n+' (?:patients|participants|women|men)\\b','i').test(s))&&/\d/.test(s);});
      value=actual[0]+' surgery';
    }
    if(proof)output.push({id:rule.id,field:rule.field,proof,value});
  }
  return output;
}
export function studyProof(record,rules,scopes){
  const selected=rules.filter(r=>['human_primary_study','surgical_population'].includes(scopes[r.id]?.subject));
  if(!selected.length)return [];
  const observed=verify(record,selected,scopes);
  const inherited=selected.filter(r=>populationDesign(r)==='comparison'&&
    scopes[r.id].subject==='human_primary_study'&&!observed.some(x=>x.id===r.id));
  if(!inherited.length)return observed;
  const legacy=Object.fromEntries(inherited.map(r=>[r.id,{...scopes[r.id],subject:'clinical_comparison_extended'}]));
  return observed.concat(comparisonProof(record,inherited,legacy));
}

