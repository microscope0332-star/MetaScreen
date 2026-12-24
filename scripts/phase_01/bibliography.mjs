export function parseRis(bytes) {
  const encoding=bytes[0]===255&&bytes[1]===254?'utf-16le':bytes[0]===254&&bytes[1]===255?'utf-16be':'utf-8';
  const lines=new TextDecoder(encoding,{fatal:true}).decode(bytes).split(/\r\n|\n|\r/);
  const records=[]; let fields=null,tag;
  for(const line of lines) {
    if(!line.trim()) continue;
    const match=/^([A-Z0-9]{2})  -(?: (.*))?$/.exec(line);
    if(!match) {
      if(!fields||!tag) throw Error('invalid_ris_continuation');
      const items=fields[tag];items[items.length-1]+='\n'+line.trimStart();continue;
    }
    const [,k,value='']=match;
    if(k==='TY'){if(fields) throw Error('missing_ER');fields={};}
    if(!fields) throw Error('missing_TY');
    if(k==='ER'){
      const first=(...keys)=>keys.map(key=>fields[key]?.[0]).find(Boolean)??'';
      records.push({id:'RIS-'+(records.length+1),title:first('TI','T1'),abstract:(fields.AB??fields.N2??[]).join('\n'),
        keywords:fields.KW??[],authors:fields.AU??fields.A1??[],doi:first('DO'),pmid:first('PM')||(/^PMID[: ]+(\d+)$/i.exec(first('AN'))?.[1]??''),
        year:first('PY','Y1'),fields});fields=null;tag=null;continue;
    }
    (fields[k]??=[]).push(value);tag=k;
  }
  if(fields||!records.length) throw Error('incomplete_ris');
  return records;
}
export function fromNoteExpress(row) {
  const f=row.fields;
  if(!row.uid||typeof f?.Title!=='string') throw Error('unsupported_ne_record');
  const array=v=>Array.isArray(v)?v:typeof v==='string'?v.split(/[;\n]/).map(x=>x.trim()).filter(Boolean):[];
  const pubmed=/\b(?:pubmed\.ncbi\.nlm\.nih\.gov\/|ncbi\.nlm\.nih\.gov\/pubmed\/)(\d+)/i.exec(String(f.URL??''))?.[1];
  let legacy;
  try {
    const url=new URL(f.URL);
    if(['ncbi.nlm.nih.gov','www.ncbi.nlm.nih.gov'].includes(url.hostname)&&url.searchParams.get('db')==='pubmed'
      &&url.searchParams.get('list_uids')===String(f.Accession)&&/^\d+$/.test(String(f.Accession)))legacy=String(f.Accession);
  }catch{}
  const accession=String(f.Accession??'').match(/^(?:PMID\s*:\s*|PubMed\s*:\s*)(\d+)$/i)?.[1];
  return {id:row.uid,title:f.Title,abstract:f.Abstract??'',authors:array(f.Author),keywords:array(f.Keywords),
    doi:f.DOI??'',pmid:String(f.PMID??f['PubMed ID']??pubmed??legacy??accession??''),year:f.Year??'',fields:f};
}

