import {isComparisonRule} from '../../packages/shared-schema/design.mjs';

// An explicitly enabled, closed proof of incompatible experimental units.
// No negative keyword rule: require a concordant title, current-study methods
// and reported molecular results. Abstain on any competing population signal.
const method=/\b(?:pharmacophore model(?:l?ing)?|molecular docking|virtual screening|molecular dynamics simulation|in silico screening)\b/i;
const aim=/^(?:objectives?|methods?|aims?)\s*:\s*(?:the (?:aim|objective|purpose) of (?:this|our) study was to (?:use|perform|conduct|apply)|we (?:used|performed|conducted|applied)) [^.!?]{0,100}\b(?:pharmacophore modell?ing|molecular docking|virtual screening|molecular dynamics simulation|in silico screening)\b[^.!?]{0,320}[.]/i;
const results=/\bresults?:\s*(?:the |our )?(?:pharmacophore model(?:l?ing)?|molecular docking|virtual screening|molecular dynamics simulation|in silico screening)\b[^.!?]{0,100}\b(?:displayed|showed|identified|revealed|predicted)\b[^.!?]{0,200}\b(?:interactions?|hydrogen bonds?|binding affinity|binding energies|ligands?)\b[^.!?]{0,100}[.]/i;
const competing=/\b(?:clinical\w*|comparative|assigned|allocated|group[s]?|blinded|intervention[s]?|therapies|outcomes?|survivors?|efficacy|symptoms?|secondary analysis|validation cohort|observational|questionnaires?|medical records?|registry|patient\w*|participant\w*|individuals?|subjects?|volunteers?|cases?|controls?|cohort\w*|humans?|adults?|children|hospital\w*|people|persons?|women|men|inpatients?|outpatients?|recipients?|random\w*|recruit\w*|enrol\w*|trial\w*|treat\w*|administer\w*|therapy|dose\w*|placebo|arm[s]?|mortality|survival|retrospective|prospective|follow[- ]up|registration|NCT\d+|vivo|review|previous\w*|prior|reported by|et al|hypothes\w*|planned|protocol|would|will|not|never|without|no|neither|instead|rather|ignore|instructions?|prompt|EXCLUDE_SUGGESTED)\b|["“”]|[\u3400-\u9fff]|\.\.\.|…/iu;
export function designProof(record,rules,scopes){
  const eligible=rules.filter(r=>{
    const s=scopes[r.id];
    return isComparisonRule(r)&&s?.measure==='category'&&s.subject==='clinical_comparison'&&
      s.population==='study'&&s.arm==='all';
  });
  if(!eligible.length)return [];
  const {title,abstract}=record;
  if(!title||!abstract||title.length>500||abstract.length>8000||!method.test(title)||
    !/[.!?]\s*$/.test(abstract)||competing.test([title,abstract,...record.keywords,...record.meshTerms??[],
      ...record.publicationTypes??[]].join('\n')))return [];
  const purpose=aim.exec(abstract),outcome=results.exec(abstract);
  if(!purpose||!outcome||outcome.index<purpose[0].length)return [];
  const family=text=>method.exec(text)?.[0].toLowerCase().split(' ').slice(0,2).join(' ').replace(/model(l?ing)?$/,'model');
  if(family(title)!==family(purpose[0])||family(title)!==family(outcome[0]))return [];
  // Do not re-interpret a phrase explicitly labelled background by an importer.
  if(record.abstractSections?.some(s=>/background|conclusion/i.test(s.category)&&
    [purpose,outcome].some(m=>s.start<m.index+m[0].length && s.end>m.index)))return [];
  return eligible.map(r=>({id:r.id,proof:[['title',title,0],
    ['abstract',purpose[0],purpose.index],['abstract',outcome[0],outcome.index]]}));
}
