const names = {
  PMID:'pmid', DOI:'doi', TY:'publicationTypes', TI:'title', T1:'title', CT:'title', AB:'abstract', N2:'abstract',
  AU:'authors', A1:'authors', PY:'year', Y1:'year', DA:'year', JO:'journal', JF:'journal',
  JA:'journal', T2:'journal', DO:'doi', PM:'pmid', LA:'language', KW:'keywords', MH:'meshTerms',
  DB:'sourceDatabase', ID:'externalId', AN:'externalId', UR:'url', M3:'publicationTypes'
};

// Only column-zero tags can end a continuation. Preserve embedded line endings and indentation.
export function* ris(text) {
  let begin = null, fields = [], consumed = 0;
  for (const line of text.matchAll(/^(PMID|DOI|[A-Z0-9]{2})[ \t]{1,2}-(?:[ \t](.*)|$)/gm)) {
    const [, key, body=''] = line;
    if (key === 'TY') {
      if (begin !== null) yield {error:'missing_ER'};
      else if (text.slice(consumed,line.index).trim()) yield {error:'missing_TY'};
      begin = line.index;
      fields = [];
    }
    if (begin === null) continue;
    const prev = fields.at(-1);
    if (prev) prev.end = line.index - begin;
    if (key === 'ER') {
      yield {raw:text.slice(begin,line.index+line[0].length), fields};
      consumed = line.index + line[0].length;
      begin = null;
    } else {
      fields.push({key,name:names[key],start:line.index+line[0].length-body.length-begin});
    }
  }
  if (begin !== null) yield {error:'missing_ER'};
  else if (text.slice(consumed).trim()) yield {error:'missing_TY'};
}
