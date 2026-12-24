const aliases = {
  title:'title|articletitle|documenttitle|题名|题目|标题|篇名|文献标题',
  abstract:'abstract|abstracttext|摘要|中文摘要|英文摘要|内容摘要',
  authors:'author|authors|authorfullname|作者|著者',year:'year|publicationyear|pubyear|date|年份|发表年份|出版年',
  journal:'journal|journaltitle|journaltitlefull|sourcetitle|期刊|刊名|来源期刊',
  doi:'doi|digitalobjectidentifier',pmid:'pmid|pubmedid',language:'language|lang|语言|语种',
  publicationTypes:'publicationtype|publicationtypes|documenttype|type|文献类型',
  keywords:'keywords|keyword|authorkeywords|关键词|关键字',meshTerms:'mesh|meshterms|主题词',
  sourceDatabase:'source|sourcedatabase|database|数据库|来源数据库|来源',
  externalId:'externalrecordid|externalid|accessionnumber|id|uid|外部编号|编号',tags:'tags|标签'
};
const names = new Map(Object.entries(aliases).flatMap(([name,keys])=>keys.split('|').map(k=>[k,name])));
export const fieldName = key=>names.get(key.toLowerCase().replace(/[\s_.-]/gu,''));

// Quoted fields can span any number of physical lines. Resync at a newline only on an error.
function row(text, offset, separator) {
  let i=offset;
  const fields=[];
  for (;;) {
    const quoted=text[i]==='"';
    if (quoted) i++;
    const start=i;
    if (quoted) {
      for (;;) {
        i=text.indexOf('"',i);
        if (i<0) return null;
        if (text[i+1]!=='"') break;
        i+=2;
      }
    } else {
      while (i<text.length && text[i]!==separator && !'\r\n'.includes(text[i])) {
        if (text[i]==='"') return null;
        i++;
      }
    }
    fields.push({start:start-offset,end:i-offset,quoted});
    if (quoted) i++;
    if (text[i]===separator) { i++; continue; }
    if (i<text.length && !'\r\n'.includes(text[i])) return null;
    return {raw:text.slice(offset,i),fields,next:i+(text.startsWith('\r\n',i)?2:1)};
  }
}

export function* tabular(text, separator) {
  const header=row(text,0,separator);
  if (!header) throw Error('invalid_header');
  const keys=header.fields.map(f=>header.raw.slice(f.start,f.end).replaceAll('""','"').trim());
  if (!keys.some(k=>fieldName(k)==='title')) throw Error('invalid_header');
  for (let i=header.next; i<text.length;) {
    const entry=row(text,i,separator);
    if (!entry) {
      yield {error:'invalid_quoting'};
      const next=/[\r\n]/g;
      next.lastIndex=i;
      if (!next.exec(text)) break;
      i=next.lastIndex;
      continue;
    }
    i=entry.next;
    if (!entry.raw.trim()) continue;
    if (entry.fields.length!==keys.length) {yield {error:'column_count'}; continue;}
    entry.fields.forEach((f,j)=>Object.assign(f,{key:keys[j],name:fieldName(keys[j])}));
    yield entry;
  }
}
