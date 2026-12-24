import {assembleAbstract} from '@metascreen/literature-parser';

// A closed grammar of current-study statements. Only a complete sentence can
// attest to context. The model cannot choose a fragment that hides a qualifier.
export function observations(record) {
  const results=[];
  const {abstract}=record;
  if (!abstract) return results;
  const sections=record.abstractSections?.length?record.abstractSections:
    assembleAbstract([{text:abstract,map:[],field:{}}]).abstractSections;
  for (const section of sections) {
    if (!['Methods','Results','Unstructured'].includes(section.category)) continue;
    const text=abstract.slice(section.start,section.end);
    // Cross-sentence attribution (protocols, prior publications, quotations)
    // cannot be safely resolved by the bounded sentence grammar.
    if (/\b(?:earlier (?:study|trial)|previous(?:ly)?|prior (?:study|trial|work)|hypothetical|hypothesized|proposed|planned|protocol|would|will|reported by|et al)\b|既往|以往|假设|计划|拟开展|前人|["“”]/iu.test(text)) continue;
    const boundary=/(?<!\d)\.|\.(?!\d)|[。!?！？]/gu;
    let pos=0;
    function sentence(end) {
      const raw=text.slice(pos,end);
      const s=raw.replace(/^\s*(?:(?:methods?|results?|方法|结果)\s*[:：]\s*)?/iu,'').trim();
      if (!s || s.length>500) return;
      const start=section.start+pos+raw.indexOf(s);
      function add(field,measure,subject,literal,{population='study',arm='all',value,negated=false}={}) {
        const offset=start+s.indexOf(literal);
        results.push({field,scope:{measure,subject,population,arm},value,negated,
          literal,start:offset,end:offset+literal.length,context:s,contextStart:start});
      }
      let m;
      if ((m=/^(?:The )?(total|single|fraction) (?:TBI|total body irradiation) dose was (\d+(?:\.\d+)?\s*(?:cGy|mGy|Gy))(?: in the (intervention|control) (?:group|arm))?$/i.exec(s))) {
        add('dose',m[1].toLowerCase()+'_dose','TBI',m[2],{arm:m[3]?.toLowerCase()??'all'});
      } else if ((m=/^(?:All patients|All participants) received (?:a )?total (?:TBI dose|dose of TBI) of (\d+(?:\.\d+)?\s*(?:cGy|mGy|Gy))$/i.exec(s))) {
        add('dose','total_dose','TBI',m[1]);
      } else if ((m=/^(?:本研究)?(?:TBI|全身照射)总剂量(?:为|是)(\d+(?:\.\d+)?\s*(?:Gy|cGy|mGy))$/i.exec(s))) {
        add('dose','total_dose','TBI',m[1]);
      } else if ((m=/^(?:The )?(minimum|median|mean) follow[- ]?up(?: duration)? was (\d+(?:\.\d+)?\s*(?:months?|years?|days?|weeks?))$/i.exec(s))) {
        add('duration',m[1].toLowerCase()+'_followup','followup',m[2]);
      } else if ((m=/^(最短|中位|平均)随访(?:时间)?为(\d+(?:\.\d+)?\s*(?:个月|年|周|天))$/u.exec(s))) {
        add('duration',({'最短':'minimum','中位':'median','平均':'mean'})[m[1]]+'_followup','followup',m[2]);
      } else if ((m=/^(?:The age range was|(?:All )?(?:patients|participants) were aged|本研究患者年龄为)\s*(\d+(?:\.\d+)?\s*(?:-|–|—|至| to )\s*\d+(?:\.\d+)?\s*(?:years?|months?|岁|个月))$/i.exec(s))) {
        add('age','age_range','age',m[1]);
      } else if ((m=/^(?:The )?mean age was (\d+(?:\.\d+)?\s*years?)$/i.exec(s))) {
        add('age','mean_age','age',m[1]);
      } else if ((m=/^(?:We enrolled|We included|The (pediatric subgroup|intervention group|control group) included) (\d+) (?:participants|patients|children)$/i.exec(s))) {
        const group=m[1]?.toLowerCase();
        add('count','sample_size','participants',m[2],{population:group==='pediatric subgroup'?'pediatric':'study',
          arm:group?.endsWith(' group')?group.split(' ')[0]:'all'});
      } else if ((m=/^(All patients|No patients|The intervention group|The control group) received (busulfan)$/i.exec(s))) {
        const who=m[1].toLowerCase();
        add('concept','concept','busulfan',m[2],{value:'busulfan',negated:who==='no patients',
          arm:who.startsWith('the ')?who.split(' ')[1]:'all'});
      } else if ((m=/^(所有患者均接受了|所有患者均未接受)(白消安)(?:治疗)?$/.exec(s))) {
        add('concept','concept','busulfan',m[2],{value:'busulfan',negated:m[1].includes('未')});
      } else if ((m=/^(?:We enrolled|We studied|This study included) (?:only )?(human participants|mice|rats|rabbits|humans)$/i.exec(s))) {
        add('other','category','species',m[1],{value:m[1].toLowerCase().startsWith('human')?'human':'animal'});
      } else if ((m=/^We (?:conducted|performed) a (systematic review|narrative review|retrospective cohort study|prospective cohort study|randomized controlled trial)$/i.exec(s))) {
        add('design','category','design',m[1],{value:m[1].toLowerCase()});
      } else if ((m=/^We enrolled only patients with (AML|ALL|asthma|diabetes)$/i.exec(s))) {
        const value=['aml','all'].includes(m[1].toLowerCase())?m[1].toUpperCase():m[1].toLowerCase();
        add('other','category','diagnosis',m[1],{value});
      } else if ((m=/^We (observed|did not observe) (cataracts|mortality|relapse)$/i.exec(s))) {
        const value=m[2].toLowerCase();
        add('concept','concept',value,m[2],{value,negated:m[1].toLowerCase().startsWith('did')});
      }
    }
    for (const match of text.matchAll(boundary)) {
      sentence(match.index);
      pos=match.index+match[0].length;
    }
    sentence(text.length);
  }
  return results;
}

export function sameScope(a,b) {
  return a && b && ['subject','measure','population','arm'].every(k=>a[k]===b[k]);
}
