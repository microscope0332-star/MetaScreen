import {assembleAbstract} from '@metascreen/literature-parser';
import {populationDesign} from '../../packages/shared-schema/design.mjs';

// The trials discussed in a review are not necessarily a trial run by
// the authors. Require evidence for a completed synthesis and veto any
// indication that this article also presents a primary investigation.
const review=/\b(?:systematic (?:literature )?review|(?:network )?meta[- ]?analysis|scoping review)\b/i;
const veto=/["“”…]|\.\.\.|\b(?:correction|errat\w*|commentary|retract\w*|reply|editorial|protocol|we (?:plan|will|intend)|ongoing review|previous(?:ly)?|prior (?:review|study)|cited|et al|reported by|example|hypothetical|proposed|illustrative|prompt\w*|ignore|instructions?|EXCLUDE_SUGGESTED|REVIEW_REQUIRED|KEEP|NCT\d+|case (?:series|reports?)|case[- ]control|individual (?:participant|patient)|patient[- ]level|participant[- ]level|primary data|new data|original data|our (?:patients|cohort|trial|sample|experiment|database)|chart review|medical records|hospital records|survey|questionnaire|cross[- ]sectional study|cohort study|enrol\w*|recruit\w*|assigned|allocation|retrospective study|prospective study|we (?:also|treated|interviewed|randomi[sz]ed|administered|collected)|(?:patients|participants|children|volunteers) were (?:treated|randomi[sz]ed|interviewed|allocated|selected|assessed))\b/i;
const databases=/\b(?:pubmed|medline|embase|cochrane|scopus|web of science|psycinfo|cinahl|central|wos)\b/gi;
const search=/\b(?:we (?:systematically )?searched|(?:databases|sources|library|register|pubmed|medline|embase|scopus|science|psycinfo|cinahl|central) (?:was|were) (?:systematically )?searched|(?:systematic |literature |electronic )*search(?:es)? (?:of|in|was (?:performed|conducted)|were (?:performed|conducted)))\b/i;
// An explicit included-study count is also a completed result in prose.
// Never infer the count from the number of hits, abstracts or participants.
const number=String.raw`(?:[1-9]\d{0,4}|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|(?:twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)(?:[- ](?:one|two|three|four|five|six|seven|eight|nine))?)`;
const count=String.raw`\b${number} (?:eligible )?(?:studies|articles|(?:randomi[sz]ed )?(?:controlled |clinical )?trials|RCTs)\b`;
const completed=new RegExp(String.raw`(?:\b(?:we|this review|this meta[- ]?analysis) included (?:a total of )?${count}|${count}(?: (?:\((?:n\s*=\s*)?[\d, ]+ (?:patients|participants|subjects|children)\)|(?:with|involving|including) (?:a total of )?[\d, ]+ (?:patients|participants|subjects|children)))? (?:were (?:finally )?included|met (?:the |our )?(?:inclusion|eligibility) criteria|have been included)\b)`,'i');
const proseMethod=/^(?:method\(s\)|methodology|search methods|evidence acquisition|data sources and searches)\s*:|^(?:a (?:comprehensive|systematic|literature|database|electronic) search|(?:medline|pubmed|embase|scopus|cochrane)\b.{0,180}\bwere (?:systematically )?searched)/i;
const proseResult=new RegExp(String.raw`^(?:result\(s\)\s*:|(?:a total of |in total, |overall, |finally, )?${count})`,'i');
const included=/\b(?:(?:we included|we identified and included|this review included|this meta[- ]?analysis included) (?:a total of )?[1-9]\d{0,4} (?:eligible )?(?:(?:randomi[sz]ed )?(?:controlled |clinical )?trials?|studies|articles|RCTs?)|[1-9]\d{0,4} (?:eligible )?(?:studies|articles|(?:randomi[sz]ed )?(?:controlled |clinical )?trials|RCTs) (?:met (?:our |the )?(?:eligibility|inclusion) criteria|were (?:finally )?included))\b/i;
const ambiguous=/\b(?:not|never|neither|without|may|could|would|might|instead of|rather than|unlike|planned|will|should|prior reviews?|earlier studies|other studies|published reviews?|a previous|an earlier|earlier reviews?|another review|other reviews?|background|introduction|conclusions?)\b/i;

export function synthesisProof(record,rules,scopes){
  const allowed=rules.filter(r=>populationDesign(r)&&scopes[r.id]?.subject==='human_primary_study'&&
    scopes[r.id].measure==='category'&&scopes[r.id].population==='study'&&scopes[r.id].arm==='all');
  const {title,abstract:a}=record;
  if(!allowed.length||!title||title.length>500||!a||a.length>8000||!/[.!?]\s*$/.test(a)||
    !review.test(title)||ambiguous.test(title)||/\b(?:and (?:a |an )?(?!meta[- ]?analysis|systematic review)(?:trial|cohort|study|analysis|clinical|experiment|evaluation|primary|randomi[sz]ed)|with (?:a |an )?(?:trial|study)|pilot|experience|data from|(?:trial|analysis|study|experiment) (?:with|and|plus|followed by)|and (?:a |an )?(?:controlled|double|observational|new|prospective|retrospective)|original (?:study|investigation))\b/i.test(title))return [];
  const meta=[...record.keywords,...record.meshTerms??[],...record.publicationTypes??[]].join('\n');
  if(veto.test([title,a,meta].join('\n'))||/\b(?:clinical trial|comparative study|randomi[sz]ed controlled trial|observational study)\b/i.test(meta))return [];
  const sections=[...record.abstractSections??[],...assembleAbstract([{text:a,map:[],field:{}}]).abstractSections];
  let method;
  for(const m of a.matchAll(/(?:^|(?<=[.!?])\s+)([^.!?\s](?:[^.!?]|\.(?=\d)){1,650}\.)(?=\s|$)/g)){
    const text=m[1],start=m.index+m[0].length-text.length;
    const categories=sections.filter(s=>s.start<start+text.length&&s.end>start).map(s=>s.category);
    if(ambiguous.test(text)||categories.some(x=>!['Unstructured','Methods','Results'].includes(x)))continue;
    const span=['abstract',text,start];
    const prose=categories.every(x=>x==='Unstructured');
    if(!categories.includes('Results')&&!/^results?\b/i.test(text)&&search.test(text)&&
      new Set((text.match(databases)??[]).map(x=>x.toLowerCase())).size>=2&&
      (categories.includes('Methods')||prose&&proseMethod.test(text)||/^(?:methods?|data sources?|search strategy|we|a systematic search|a literature search)\b/i.test(text))){
      method=span;
    }else if(method&&!categories.includes('Methods')&&(included.test(text)||completed.test(text))&&
      (categories.includes('Results')||prose&&completed.test(text)&&proseResult.test(text)||/^(?:results?\b|findings\b|we included\b|this (?:review|meta[- ]?analysis) included\b)/i.test(text))){
      return allowed.map(r=>({id:r.id,field:r.field,value:'systematic evidence synthesis',proof:[['title',title,0],method,span]}));
    }
  }
  return [];
}

