import {createHash,randomUUID} from 'node:crypto';
import {extname} from 'node:path';
import {validate} from '@metascreen/shared-schema';
import {normalizeDoi} from '@metascreen/moonbit-core';
import {ris} from './ris.mjs';
import {pubmed} from './pubmed.mjs';
import {bibtex} from './bibtex.mjs';
import {tabular} from './tabular.mjs';
import {clean,abstractStatus} from './abstract.mjs';

export {parseRis,fromNoteExpress} from '../../scripts/phase_01/bibliography.mjs';
export {originalSpans,assembleAbstract,abstractStatus} from './abstract.mjs';
export {medicalDictionary} from './terms.mjs';

const formats=new Map([['ris',ris],['xml',pubmed],['bibtex',bibtex],
  ['csv',s=>tabular(s,',')],['tsv',s=>tabular(s,'\t')]]);
export const encodings=['auto','utf-8','utf-16le','utf-16be','gb18030','gbk','gb2312','big5'];

function decode(bytes,encoding) {
  if (!encodings.includes(encoding)) throw Error('invalid_encoding');
  if (encoding==='auto') {
    if (bytes[0]===255 && bytes[1]===254) encoding='utf-16le';
    else if (bytes[0]===254 && bytes[1]===255) encoding='utf-16be';
    else {
      encoding='utf-8';
      try {return {text:new TextDecoder(encoding,{fatal:true}).decode(bytes),encoding};}
      catch {
        // Prefer isolating occasional damaged UTF-8 records over reinterpreting a whole file.
        const tentative=new TextDecoder().decode(bytes);
        const bad=tentative.match(/\uFFFD/g)?.length??0;
        const valid=tentative.match(/[^\x00-\x7f\uFFFD]/g)?.length??0;
        if (valid<=bad*3 && !bytes.subarray(0,3).equals(Buffer.from([239,187,191]))) {
          try {return {text:new TextDecoder('gb18030',{fatal:true}).decode(bytes),encoding:'gb18030'};}
          catch { /* decode below, then isolate corrupt rows */ }
        }
      }
    }
  }
  return {text:new TextDecoder(encoding).decode(bytes),encoding};
}

const unique=values=>[...new Set(values.filter(Boolean))];
function normalize({raw,fields},ctx) {
  if (/[\u0000\uFFFD]/u.test(raw)) return {error:'invalid_encoding'};
  const values=new Map(), parts=[];
  for (const field of fields) {
    if (!field.name) continue;
    const result=clean(raw,field,ctx.format);
    if (!result.text) continue;
    if (field.name==='abstract') {
      const prior=parts.at(-1);
      if (field.join && prior) {
        const offset=prior.text.length;
        prior.text+=result.text;
        for (const r of result.map) prior.map.push({...r,start:r.start+offset,end:r.end+offset});
      } else parts.push({...result,field});
      continue;
    }
    const list=values.get(field.name)??[];
    if (field.join && list.length) list[list.length-1]+=result.text;
    else list.push(result.text);
    values.set(field.name,list);
  }
  const all=k=>values.get(k)??[], first=k=>all(k)[0]??null;
  const list=k=>unique(all(k).flatMap(s=>s.split(/[;；|]/)).map(s=>s.trim()));
  if (!first('title')) return {error:'missing_title'};
  const sourceDatabase=first('sourceDatabase')??ctx.sourceDatabase??(ctx.format==='xml'?'PubMed':ctx.format.toUpperCase());
  const ids=all('externalId').map(s=>s.match(/^(?:pmid|pubmed)\s*:?\s*(\d+)$/i)?.[1]??
    (/^(pubmed|medline)$/i.test(sourceDatabase)?s:null));
  const urls=all('url').map(s=>s.match(/^https?:\/\/(?:pubmed\.ncbi\.nlm\.nih\.gov\/|(?:www\.)?ncbi\.nlm\.nih\.gov\/pubmed\/)(\d+)/i)?.[1]);
  const pmids=unique([...all('pmid'),...ids,...urls].map(s=>s?.match(/^(?:pmid\s*:?\s*)?([1-9]\d{0,11})$/i)?.[1]));
  const dois=unique(all('doi').map(s=>normalizeDoi(s.normalize('NFKC'))).filter(s=>/^10\.\d{4,9}\/\S+$/u.test(s)));
  const pmid=pmids[0]??null, doi=dois[0]??null;
  const authors=all('authors').flatMap(s=>s.split(ctx.format==='bibtex'?/\s+and\s+/i:/[;；|]/)).map(s=>s.trim()).filter(Boolean);
  const status=abstractStatus(parts,sourceDatabase,ctx.at);
  const record={
    schemaVersion:1,id:randomUUID(),projectId:ctx.projectId,importBatchId:ctx.importBatchId,
    externalId:first('externalId')??pmid,title:first('title'),authors,
    year:Number(first('year')?.match(/(?:^|\D)([12]\d{3})(?!\d)/)?.[1])||null,
    journal:first('journal'),language:first('language'),doi,pmid,
    publicationTypes:list('publicationTypes'),keywords:list('keywords'),meshTerms:list('meshTerms'),
    sourceDatabase,originalRecord:raw,fieldMap:fields.map(({key,name,start,end})=>({key,name:name??null,start,end})),
    recordHash:createHash('sha256').update(raw).digest('hex'),...status
  };
  if (dois.length>1 || pmids.length>1) record.tags.push('IDENTIFIER_CONFLICT');
  record.tags=unique([...record.tags,...list('tags').filter(t=>!['ABSTRACT_MISSING','IDENTIFIER_CONFLICT'].includes(t))]);
  return validate('LiteratureRecord',record)?{record}:{error:'invalid_record'};
}

// Lazy per-record normalization allows the SQLite writer to release each payload after INSERT.
export function parseLiterature(bytes,{filename,encoding='auto',sourceDatabase,projectId=randomUUID(),
  importBatchId=randomUUID(),at=new Date().toISOString()}) {
  if (!Buffer.isBuffer(bytes)||!bytes.length||typeof filename!=='string') throw Error('invalid_request');
  const extension=extname(filename).slice(1).toLowerCase();
  const format=extension==='bib'?'bibtex':extension;
  if (!formats.has(format)) throw Error('unsupported_format');
  const decoded=decode(bytes,encoding);
  if (!decoded.text.trim()) throw Error('empty_file');
  const ctx={format,projectId,importBatchId,sourceDatabase,at};
  function* entries() {
    let index=0;
    for (const item of formats.get(format)(decoded.text)) {
      index++;
      yield {index,...(item.error?item:normalize(item,ctx))};
    }
  }
  return {...ctx,encoding:decoded.encoding,entries:entries()};
}
