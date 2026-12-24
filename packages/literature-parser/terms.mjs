const builtins={
  TBI:['total body irradiation','total-body irradiation','全身照射','全身放射治疗'],
  HSCT:['HCT','hematopoietic stem cell transplantation','haematopoietic stem cell transplantation',
    'hematopoietic cell transplantation','造血干细胞移植'],
  Busulfan:['BU','busulphan','白消安','白血福恩'],
  VOD:['SOS','veno-occlusive disease','sinusoidal obstruction syndrome','肝静脉闭塞病','肝窦阻塞综合征']
};
const key=s=>s.normalize('NFKC').toLowerCase().replace(/[-\s‐‑–]+/gu,' ').trim();

// An abbreviation may have multiple interpretations. Never choose a clinical meaning here.
export function medicalDictionary(custom={}) {
  const aliases=new Map();
  for (const [concept,terms] of [...Object.entries(builtins),...Object.entries(custom)]) {
    if (!concept.trim() || !Array.isArray(terms)) throw Error('invalid_term');
    for (const term of [concept,...terms]) {
      if (typeof term!=='string'||!term.trim()) throw Error('invalid_term');
      const k=key(term);
      if (!aliases.has(k)) aliases.set(k,new Set());
      aliases.get(k).add(concept);
    }
  }
  return {candidates(term){return [...(aliases.get(key(term))??[])];}};
}
