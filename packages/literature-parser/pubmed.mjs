import {SaxesParser} from 'saxes';
import {decodeHTMLStrict} from 'entities';

const citation = 'PubmedArticle/MedlineCitation';
const article = citation + '/Article';
const pubdata = 'PubmedArticle/PubmedData/ArticleIdList/ArticleId';
const paths = new Map([
  [citation+'/PMID','pmid'], [article+'/ArticleTitle','title'],
  [article+'/Abstract/AbstractText','abstract'], [citation+'/OtherAbstract/AbstractText','abstract'],
  [article+'/Journal/Title','journal'], [article+'/Journal/JournalIssue/PubDate/Year','year'],
  [article+'/Journal/JournalIssue/PubDate/MedlineDate','year'], [article+'/ArticleDate/Year','year'],
  [article+'/Language','language'], [article+'/PublicationTypeList/PublicationType','publicationTypes'],
  [citation+'/MeshHeadingList/MeshHeading/DescriptorName','meshTerms'],[citation+'/KeywordList/Keyword','keywords']
]);

function parseArticle(raw) {
  const parser = new SaxesParser(), stack = [], fields = [];
  // Accept known, semicolon-terminated HTML entities without substituting into the raw XML.
  for (const m of raw.matchAll(/&([a-zA-Z][a-zA-Z0-9]{1,31});/g)) {
    const decoded=decodeHTMLStrict(m[0]);
    if (decoded!==m[0]) parser.ENTITIES[m[1]]=decoded;
  }
  let author;
  parser.on('opentag', ({name,attributes:a})=>{
    if (stack.length > 128) throw Error('xml_depth');
    const path = (stack.length ? stack.at(-1).path+'/' : '') + name;
    stack.push({path, key:name, start:parser.position, a});
    if (path===article+'/AuthorList/Author') author = {};
  });
  parser.on('closetag', ({name:key,isSelfClosing})=>{
    const {path,start,a} = stack.pop();
    if (isSelfClosing) return;
    const end = raw.lastIndexOf('</',parser.position-1);
    let name = paths.get(path);
    if (path===pubdata && ['doi','pubmed'].includes(a.IdType)) name = a.IdType==='doi'?'doi':'pmid';
    if (path===article+'/ELocationID' && a.EIdType==='doi' && a.ValidYN!=='N') name='doi';
    if (author && ['LastName','ForeName','Initials','Suffix','CollectiveName'].includes(key))
      author[key]=raw.slice(start,end);
    if (path===article+'/AuthorList/Author') {
      const value=author.CollectiveName || [author.LastName, author.ForeName || author.Initials,author.Suffix].filter(Boolean).join(' ');
      fields.push({key,name:'authors',start,end,value});
      author=null;
    }
    if (name) fields.push({key:path,name,start,end,label:a.Label,category:a.NlmCategory});
  });
  parser.write(raw).close();
  return {raw,fields};
}

// Frame each article independently, ignoring apparent boundaries in comments and CDATA.
// The outer PubMed DTD is never loaded or resolved.
export function* pubmed(text) {
  let start = null, count = 0;
  for (const token of text.matchAll(/<!--[\s\S]*?-->|<!\[CDATA\[[\s\S]*?\]\]>|<\/?PubmedArticle(?=[\s/>])[^>]*>/g)) {
    if (token[0].startsWith('<!')) continue;
    if (!token[0].startsWith('</')) {
      count++;
      if (start!==null) yield {error:'invalid_xml'};
      start=token.index;
      if (!token[0].endsWith('/>')) continue;
    }
    if (start!==null) {
      const raw=text.slice(start,token.index+token[0].length);
      try { yield parseArticle(raw); } catch { yield {error:'invalid_xml'}; }
      start=null;
    }
  }
  if (!count || start!==null) yield {error:'invalid_xml'};
}
