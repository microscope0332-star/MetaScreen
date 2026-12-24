// Only entire, independently decidable exclusion clauses. The dictionary
// describes the protocol, not a bag of words to look for in a record.
const clauses=[
  ['systematic',/^(?:systematic (?:literature )?reviews?|系统(?:性)?(?:综述|评价))$/i],
  ['meta',/^(?:meta[- ]?analys(?:is|es)|荟萃分析|meta分析)$/i],
  ['reviews',/^(?:(?:literature )?reviews?(?: articles?)?|综述(?:文献)?)$/i],
  ['case',/^(?:case reports?|病例报告|个案报告)$/i],
  ['series',/^(?:case series|病例系列)$/i],
  ['animals',/^(?:animal (?:studies|experiments|research)|动物(?:研究|实验))$/i],
  ['protocol',/^(?:(?:study|trial) protocols?|研究方案|试验方案)$/i],
  ['observational',/^(?:observational studies|观察性研究)$/i],
  ['retrospective',/^(?:retrospective studies|回顾性研究)$/i],
  ['minimallyInvasive',/^(?:studies (?:enrolling|including) patients undergoing minimally invasive surgery|微创手术患者(?:的研究)?)$/i],
  ['block',/^(?:studies assessing nerve blocks?|神经阻滞研究)$/i],
  ['local',/^(?:studies assessing local an(?:ae|e)sthetics?|局部麻醉药研究)$/i],
  ['blockAndLocal',/^(?:studies assessing nerve blocks? and local an(?:ae|e)sthetics?|同时评估神经阻滞和局部麻醉药的研究)$/i],
  ['special',/^(?:studies specifically targeting children with special needs or pre-existing mental health disorders)$/i]
];
export function exclusionKind(text){
 if(typeof text!=='string')return null;
 const clause=text.trim().replace(/[.。]$/,'').replace(/^(?:exclude\s+|排除[：:]?\s*)/i,'');
 return clauses.find(([,pattern])=>pattern.test(clause))?.[0]??null;
}
export function independentExclusion(r){
 return r.required&&r.stage==='abstract'&&r.type==='exclude'&&r.mode==='hybrid'&&
  r.field==='concept'&&r.op==='contains_concept'&&r.unit===''&&r.value===r.quote&&r.description===r.quote
  ?exclusionKind(r.quote):null;
}

