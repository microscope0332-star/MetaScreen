import {assembleAbstract} from '@metascreen/literature-parser';
import {isComparisonRule} from '../../packages/shared-schema/design.mjs';
import {designProof} from './design-proof.mjs';

// Opt-in only. Match complete, ordered statements before generating a typed
// study-design observation. An absent design is never a competing design.
const unsafe=/["“”]|\.\.\.|…|[\u3400-\u9fff]|\b(?:no evidence of|no longer|never|illustrative|fictional|mock|unrelated|reprint|extract from|sample text|textbook|we also (?:present|report|studied|analyzed|analysed)|we additionally|concurrent study|non[- ]?comparative trial|ignore|instructions?|prompt|EXCLUDE_SUGGESTED|KEEP|REVIEW_REQUIRED|protocol|correction|retract\w*|erratum|editorial|commentary|letter to|response to|planned|hypothetical|proposed study|we will|we plan|would|not|neither|instead of|rather than|secondary analysis|substud\w*|subgroup\w*|post[- ]hoc|ancillary|nested|embedded|mixed[- ]methods?|multiphase|pilot data|historical controls?|NCT\d+|et al|reported by|previous(?:ly)?|prior stud\w*|cited|quoted|example of|for example)\b/i;
const competing=/\b(?:compar\w*|versus|vs|control\w*|placebo|random\w*|trial\w*|cohort\w*|case[- ]control|groups?|arms?|matched|match(?:ing)?|intervention\w*|allocation|assigned|blinded|prospective|registry|registries|systematic\w*|meta[- ]?analys\w*|pooled|cross[- ]?over|experimental|parallel|comparators?|non[- ]?random\w*)\b/i;
const participants=/\b(?:patients?|participants?|volunteers?|individuals?|subjects?|children|adults?|women|men|people|boys?|girls?|persons?|recipients?|inpatients?|outpatients?|survivors?|deaths?|hospital\w*|enrol\w*|recruit\w*|in vivo|clinical\w*|treated|administer\w*|dos(?:e|ing)\w*|survival|mortality|follow[- ]?up|medical records?|therapy|assigned|allocated|cohort\w*|placebo|random\w*|controls?|trial\w*|groups?|arms?|blinded|registr\w*|observational|cases?|review\w*)\b/i;
const synthesis=/\b(?:systematic\w*|meta[- ]?analys\w*|scoping|rapid review|pooled|individual patient|patient[- ]level|participant[- ]level|patients?|participants?|subjects?|volunteers?|cohorts?|enrol\w*|recruit\w*|assigned|randomi[sz]\w*|pilot|we (?:also|treated|(?:conducted|performed)(?! a literature review, searching )|included|analysed|analyzed|studied|compared|collected|assessed|investigated)|clinical data|case report|case series|hospitali[sz]\w*|registry|medical records?|chart review|prospective|retrospective|our (?:trial|study|data)|trial registration|placebo|control group|treatment group|follow[- ]?up)\b/i;
const dataSources=/\b(?:pubmed|medline|embase|cochrane|scopus|web of science|google scholar|sciencedirect)\b/gi;

function classify(record){
  const {title,abstract:a,keywords=[],meshTerms=[],publicationTypes=[]}=record;
  if(!title||!a||title.length>500||a.length>8000||!/[.!?]\s*$/.test(a))return;
  const context=[title,a,...keywords,...meshTerms,...publicationTypes].join('\n');
  if(/\b(?:interventional|case[- ]control|historical|external|active|matched) (?:study|controls?|group|cohort)|\b(?:concurrent controls?|also enrolled|double[- ]blind|placebo[- ]controlled|comparative study|clinical trial)\b/i.test([...publicationTypes,...meshTerms,...keywords].join(' '))||/\b(?:systematic review|meta[- ]?analysis|case[- ]control|prophylaxis)\b/i.test(context))return;
  const header=['title',title,0];
  const sections=[...record.abstractSections??[],...assembleAbstract([{text:a,map:[],field:{}}]).abstractSections];
  // All matches are exact slices, including section headers. Use offsets, not
  // a second search for the same words, and reject background attribution.
  function proof(kind,...matches){
    let end=0;
    const spans=[header];
    for(const m of matches){
      if(!m||m.index<end)return;
      const text=m[0].trimStart(),start=m.index+(m[0].length-text.length);
      end=start+text.length;
      if(sections.some(s=>/background|introduction|conclusion/i.test(s.category)&&
        s.start<end&&s.end>start))return;
      if(/\b(?:background|introduction|conclusions?)\s*:\s*[^.!?]*$/i.test(a.slice(0,m.index)))return;
      spans.push(['abstract',text,start]);
    }
    return {kind,proof:spans};
  }

  if(!unsafe.test(context)&&!competing.test(context)&&!/\b(?:review|without|not a|no|other studies|another study|enrol\w*|recruit\w*|multiple stud\w*|series of cases and|study population|prospective study|clinical study)\b/i.test(context)){
    if(/\bcase series\b/i.test(title)){
      const method=/(?:^|(?<=[.!?])\s+)methods?\s*:?\s+(?:we conducted a case series of|a case series of) ([1-9]\d{0,5}) (?:[a-z]+(?:-\d+)? ){0,4}(?:patients|participants)\b[^.!?]{0,190}\./i.exec(a);
      const result=/(?:^|(?<=[.!?])\s+)results?\s*:?\s+(?:out of|among|of) (?:the )?([1-9]\d{0,5}) (?:[a-z]+(?:-\d+)? ){0,4}(?:patients|participants), [^!?]{1,190}?\.(?=\s|$)/i.exec(a);
      if(method&&result&&method[1]===result[1]&&Number(method[1])>1&&
        !/\b(?:from|out of|of the)\b/i.test(method[0].split(/patients|participants/i)[0])&&
        /\d/.test(result[0].split(',').at(-1)))return proof('case series',method,result);
    }
    if(/\b(?:(?:a |a single )?case report|report of a single case)\s*\.?\s*$/i.test(title)&&
       !/\b(?:cases|participants|subjects|series|additional patient|second (?:patient|case)|another (?:patient|case)|other (?:patient|case)|family cluster|twins|siblings|pregnancy|pregnant)\b/i.test(context)){
      const presentation=/(?:^|(?<=[.!?])\s+)(?:(?:case(?: presentation| report| description| summary)?|description of the case)(?:\s*:\s*|\s+))?(?:(?:here,? )?we (?:report|present|describe) (?:on |the case of )?|this case report describes )?an? [1-9]\d{0,2}[- ]year[- ]old (?:woman|man|girl|boy|male|female|patient) (?:patient )?(?:who )?(?:has been hospitalized|was admitted|presented|was diagnosed|was hospitalized|was referred|was transferred|with a history of|with acute|with severe)\b[^.!?]{0,250}\./i.exec(a);
      const follow=/(?:^|(?<=[.!?])\s+)(?:(?:after|on) [^.!?]{1,45}, )?(?:the patient|she|he) (?:was (?:successfully )?(?:treated|admitted|given|discharged|diagnosed|confirmed|followed|transferred|intubated)|recovered|died|remained|received|underwent|developed)\b[^.!?]{0,180}\./i.exec(a);
      const ages=a.match(/\b\d{1,3}[- ]year[- ]old\b/gi);
      // Plural patient references require a separate, explicitly generic
      // implication, after all individual evidence. Any cohort language vetoes.
      const plural=a.split(/(?<=[.!?])\s+/).filter(s=>/\bpatients\b/i.test(s));
      const singular=presentation&&follow&&!/\bpatients\b/i.test(title+' '+a.slice(0,follow.index+follow[0].length))&&
        (!plural.length||(/\b(?:we (?:present|report|describe)|this case report describes)\b/i.test(presentation[0])&&
          plural.every(s=>/^(?:in patients with|awareness of|clinicians should|physicians should|this case highlights)\b/i.test(s)&&
          !/\b(?:we|our|treated|had|were|received|enrolled|studied|observed|randomized|analyzed)\b|\d+\s+(?:of\s+)?patients/i.test(s))));
      if(singular&&ages?.length===1&&
        !(/\b(?:man|boy|male)\b/i.test(presentation[0])&&/\bshe\b/i.test(follow[0]))&&
        !(/\b(?:woman|girl|female)\b/i.test(presentation[0])&&/\bhe\b/i.test(follow[0])))
        return proof('single case report',presentation,follow);
    }
  }

  // Only explicit non-systematic literature syntheses with identified search
  // sources. Mentioning other publications alone never establishes design.
  if(!unsafe.test(context)&&!synthesis.test(context)&&!/\b(?:trial|comparative study|original research|controlled study)\b/i.test(title+' '+publicationTypes.join(' '))){
    const aim=/(?:^|(?<=[.!?])\s+)objectives?(?:\(s\))?\s*:\s*(?:the current|this|our) review (?:aimed|intended) to [^.!?]{5,260}\./i.exec(a);
    const search=/(?:^|(?<=[.!?])\s+)(?:design|methods?)(?:\(s\))?\s*:\s*(?:the research team|we) (?:performed|conducted) a literature review, searching [^.!?]{4,280}\./i.exec(a);
    const databases=/(?:^|(?<=[.!?])\s+)(?:the sources of data included|we searched) [^.!?]{5,220}\./i.exec(a);
    const multi=m=>m&&new Set(m[0].toLowerCase().match(dataSources)).size>=2;
    if(aim&&search&&multi(databases))return proof('literature review',aim,search,databases);
    const narrative=/(?:^|(?<=[.!?])\s+)(?:this paper|this article|this study) is a narrative review of (?:articles|publications|the literature)\b[^.!?]{1,320}\./i.exec(a);
    const overview=/(?:^|(?<=[.!?])\s+)(?:there are ongoing clinical trials on|published studies (?:report|show)|the reviewed articles (?:reported|showed)) [^.!?]{5,360}\./i.exec(a);
    if(multi(narrative)&&overview)return proof('narrative review',narrative,overview);
  }

  if(!unsafe.test(context)&&!participants.test(context)&&!/\b(?:without|no|humans?|human data|in children|population|efficacy study|safety study|comparative study|clinical study|case series)\b/i.test(context)){
    if(/\b(?:molecular docking|in silico|virtual screening|molecular dynamics)\b/i.test(title)){
      const approach=/(?:^|(?<=[.!?])\s+)(?:methods?:\s*)?(?:in (?:this|our) (?:in silico )?(?:molecular )?docking study, [^.!?]{0,230}(?:compounds|ligands|drugs|molecules)|(?:we (?:performed|used|conducted) molecular docking|molecular docking was used to (?:assess|evaluate|predict)|a total of \d+ [^.!?]{0,90}compounds [^.!?]{0,90}were screened by molecular docking))[^.!?]{0,320}\./i.exec(a);
      const energy=/(?:^|(?<=[.!?])\s+)(?:results?:\s*)?(?:the results of (?:this|the) study|we (?:found|report)|free energies|binding energies|the ligands) [^!?]{0,290}?[-−]\s?\d+(?:\.\d+)?\s*kcal\/mol\b[^!?]{0,190}?\.(?=\s|$)/i.exec(a);
      if(approach&&energy&&/\b(?:affinity|binding|energies)\b/i.test(energy[0])&&!/\.\s+[A-Z]/.test(energy[0].trim()))
        return proof('molecular docking',approach,energy);
    }
    if(/\b(?:binding mechanism|molecular dynamics|structural insights|binding affinity)\b/i.test(title)){
      const binding=/(?:^|(?<=[.!?])\s+)(?:among|of) \d+ [^.!?]{0,110}\btargets?\b[^.!?]{0,80}studied here, [^.!?]{0,170}affinity\b[^!?]{0,130}?kcal\/mol[^!?]{0,200}?\.(?=\s|$)/i.exec(a);
      const dynamics=/(?:^|(?<=[.!?])\s+)molecular dynamics (?:simulations? )?of [^.!?]{1,80}complex(?:es)? (?:reveals?|revealed|shows?|showed) [^.!?]{0,230}\bfree energy of [-−]?\d+(?:\.\d+)?[^.!?]{0,22}(?:kj|kcal)\/mol[^!?]{0,220}?\.(?=\s|$)/i.exec(a);
      if(binding&&dynamics&&/[-−]\d+(?:\.\d+)?[^.!?]{0,22}kcal\/mol/i.test(binding[0]))
        return proof('molecular dynamics',binding,dynamics);
    }
    if(/\bvirtual screening\b/i.test(title)&&/\bsynthesis\b/i.test(title)){
      const chemistry=/^(?:the |a )?[^.!?]{1,130}(?:was|were) (?:utilized|used) in this study to synthesize [^.!?]{2,100}complexes\./i.exec(a);
      const docking=/(?:^|(?<=[.!?])\s+)(?:furthermore, )?simulated inhibition [^.!?]{1,120}(?:was|were) conducted by [^.!?]{0,50}docking\b[^.!?]{0,70}\./i.exec(a);
      const outcome=/(?:^|(?<=[.!?])\s+)(?:the )?[^.!?]{0,55}binding mode (?:represents|showed|revealed) [^.!?]{1,170}\./i.exec(a);
      if(chemistry&&docking&&outcome)return proof('virtual screening',chemistry,docking,outcome);
    }
  }

  // A positive observation can satisfy only a specifically listed, broad
  // randomized controlled design. Never infer parallel allocation or outcomes.
  if(!unsafe.test(context.replace(/\bdid not significantly (?:increase|reduce|improve)\b/gi,'outcome'))&&
    /\brandomi[sz]ed\b/i.test(title)&&/\bplacebo[- ]controlled trial\b/i.test(title)&&
    !/\b(?:non[- ]?random\w*|quasi[- ]?random\w*|review|observational|case series|uncontrolled|single[- ]arm|open[- ]label|cross[- ]?over|retrospective|without|no random\w*)\b/i.test(context)){
    const allocation=/(?:^|(?<=[.!?])\s+)methods?\s*:\s*in this (?:[^.!?]{0,60} )?randomi[sz]ed controlled trial, [^.!?]{0,90}patients [^.!?]{0,80}were assigned to [^.!?]{0,190}placebo\b[^.!?]{0,50}\./i.exec(a);
    const result=/(?:^|(?<=[.!?])\s+)results?\s*:\s*among the [1-9]\d{1,5} patients randomi[sz]ed, [^.!?]{1,160}\./i.exec(a);
    if(allocation&&result)return proof('randomized controlled trial',allocation,result);
  }
}

export function comparisonProof(record,rules,scopes){
  const selected=rules.filter(r=>{
    const s=scopes[r.id];
    return isComparisonRule(r)&&s?.subject==='clinical_comparison_extended'&&s.measure==='category'&&
      s.population==='study'&&s.arm==='all';
  });
  if(!selected.length||!record.title||!record.abstract||record.title.length>500||record.abstract.length>8000)return [];
  const other=[...record.publicationTypes??[],...record.meshTerms??[],...record.keywords].join(' ');
  if(/\b(?:randomi[sz]\w*|comparative study|clinical trial|control group|systematic review|meta[- ]?analysis|cohort|case[- ]control)\b/i.test(other))return [];
  const match=classify(record);
  if(!match){
    // The original opt-in keeps its old contract. Apply the same proof here
    // only when no extra conflict or untrusted instruction was identified.
    if(unsafe.test([record.title,record.abstract,...record.keywords,...record.meshTerms??[],...record.publicationTypes??[]].join('\n')))return [];
    const legacy=Object.fromEntries(selected.map(r=>[r.id,{...scopes[r.id],subject:'clinical_comparison'}]));
    return designProof(record,selected,legacy).map(x=>({...x,value:'molecular modelling'}));
  }
  return selected.flatMap(r=>{
    const value=match.kind==='randomized controlled trial'
      ?r.value.find(v=>/^randomi[sz]ed controlled trials?$/i.test(v)):match.kind;
    return value?[{id:r.id,value,proof:match.proof}]:[];
  });
}

