import {fieldName} from './tabular.mjs';

function entry(text, offset, open, kind) {
  let i=open+1;
  const close=text[open]==='{'?'}':')';
  const skip=()=>{while (i<text.length && /\s/u.test(text[i])) i++;};
  const fail=()=>{throw Error('invalid_bibtex');};
  const fields=[{key:'entryType',start:1,end:kind.length+1,name:'publicationTypes'}];
  skip();
  const id=i;
  while (i<text.length && !/[,{}()\s]/.test(text[i])) i++;
  if (i===id) fail();
  fields.push({key:'citationKey',start:id-offset,end:i-offset,name:'externalId'});
  skip();
  if (text[i++]!==',') fail();
  skip();
  while (i<text.length && text[i]!==close) {
    const keyStart=i;
    while (i<text.length && /[\w:-]/.test(text[i])) i++;
    const key=text.slice(keyStart,i);
    skip();
    if (!key || text[i++]!=='=') fail();
    let join=false;
    do {
      skip();
      const delimiter=text[i], wrapped=delimiter==='{'||delimiter==='"';
      if (wrapped) i++;
      const start=i;
      let depth=0;
      while (i<text.length) {
        const c=text[i];
        if (!wrapped && /[\s,})#]/.test(c)) break;
        if (c==='\\') {i+=2; continue;}
        if (c==='{') depth++;
        if (c==='}' && --depth<0) break;
        if (delimiter==='"' && c==='"' && depth===0) break;
        i++;
      }
      fields.push({key,name:fieldName(key),start:start-offset,end:i-offset,join});
      if (wrapped && text[i++]!==(delimiter==='{'?'}':'"')) fail();
      skip();
      if (text[i]!=='#') break;
      fields.at(-1).continues=true;
      join=true;
      i++;
    } while (true);
    if (text[i]===close) break;
    if (text[i++]!==',') fail();
    skip();
  }
  if (text[i]!==close) fail();
  return {raw:text.slice(offset,i+1),fields};
}

export function* bibtex(text) {
  const marker=/@([a-z]+)\s*[{(]/ig;
  let match, found=false;
  while ((match=marker.exec(text))) {
    if (/^(comment|string|preamble)$/i.test(match[1])) continue;
    found=true;
    try {
      const item=entry(text,match.index,marker.lastIndex-1,match[1]);
      marker.lastIndex=match.index+item.raw.length;
      yield item;
    } catch {yield {error:'invalid_bibtex'};}
  }
  if (!found) yield {error:'invalid_bibtex'};
}
