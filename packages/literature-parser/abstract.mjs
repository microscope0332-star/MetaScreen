import {decodeHTMLStrict} from 'entities';

// Every non-generated character has either a linear source span or an indivisible token span.
const tokens=/<!\[CDATA\[[\s\S]*?\]\]>|<!--[\s\S]*?-->|<\/?[a-z][\w:.-]*(?:\s[^<>]*?)?\/?>|&(?:#\d+|#x[\da-f]+|[a-z]\w*);|""|\\(?:textbf|textit|emph|mathrm|textsuperscript|textsubscript)(?=\{)|\\[&%_{}$#]|[{}]/gi;
export function clean(raw,f,format) {
  const input=f.value??raw.slice(f.start,f.end);
  const runs=[];
  let text='',cursor=0;
  function append(value,start,end,token=false) {
    if (!value) return;
    if (f.name==='abstract') runs.push({start:text.length,end:text.length+value.length,
      rawStart:f.start+start,rawEnd:f.start+end,token});
    text+=value;
  }
  for (const m of input.matchAll(tokens)) {
    const s=m[0], i=m.index;
    append(input.slice(cursor,i),cursor,i);
    cursor=i+s.length;
    if (s.startsWith('<![CDATA[')) append(s.slice(9,-3),i+9,cursor-3);
    else if (s[0]==='&') append(decodeHTMLStrict(s),i,cursor,true);
    else if (s[0]==='<') {
      if (/^<(?:br\b|\/p\b|\/div\b)/i.test(s)) append('\n',i,cursor,true);
      else if (format!=='xml' && !/^<\/?(?:[bius]|em|span|font|sup|sub|strong|small|p|div|a|italic|bold)\b/i.test(s)) append(s,i,cursor);
    } else if (f.quoted && s==='""') append('"',i,cursor,true);
    else if (format==='bibtex' && s!=='""') {
      if (s.startsWith('\\') && s.length===2) append(s[1],i,cursor,true);
    } else append(s,i,cursor);
  }
  append(input.slice(cursor),cursor,input.length);
  const lo=f.join?0:text.length-text.trimStart().length;
  const hi=f.continues?text.length:text.trimEnd().length;
  const map=runs.filter(r=>r.end>lo && r.start<hi).map(r=>{
    if (!r.token) {
      r.rawStart+=Math.max(0,lo-r.start);
      r.rawEnd-=Math.max(0,r.end-hi);
    }
    r.start=Math.max(0,r.start-lo);
    r.end=Math.min(hi,r.end)-lo;
    return r;
  });
  return {text:text.slice(lo,hi),map};
}

const heading=/(?:^|[\s。；;.!?])(?:【|\[)?(background|introduction|objectives?|purpose|aims?|(?:materials? and )?methods?|results?|conclusions?|背景|研究背景|目的|研究目的|材料与方法|方法|结果|结论)(?:[】\]]\s*[:：]?|[ \t]*[:：])/giu;
function category(label) {
  if (/background|introduction|背景/i.test(label)) return 'Background';
  if (/objective|purpose|aim|目的/i.test(label)) return 'Objective';
  if (/method|方法/i.test(label)) return 'Methods';
  if (/result|结果/i.test(label)) return 'Results';
  if (/conclusion|结论/i.test(label)) return 'Conclusion';
  return 'Unstructured';
}

export function assembleAbstract(parts) {
  const abstractMap=[], abstractSections=[];
  let abstract='';
  const section=(start,end,label,kind=label)=>{
    if (end>start) abstractSections.push({start,end,label,category:category(kind)});
  };
  for (const {text,map,field} of parts) {
    if (!text) continue;
    if (abstract && !field.join) abstract+='\n';
    const offset=abstract.length;
    abstract+=text;
    for (const r of map) abstractMap.push({...r,start:r.start+offset,end:r.end+offset});
    if (field.label || field.category) {
      section(offset,abstract.length,field.label??field.category,
        category(field.category)==='Unstructured'?field.label:field.category);
      continue;
    }
    let start=offset,label=null;
    for (const m of text.matchAll(heading)) {
      const next=offset+m.index+Number(/^[\s。；;.!?]/u.test(m[0]));
      section(start,next,label);
      start=next;
      label=m[1];
    }
    section(start,abstract.length,label);
  }
  return {abstract:abstract||null,abstractMap,abstractSections};
}

export function originalSpans(record,start,end) {
  const text=record.abstract??'';
  if (!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start<0||start>=end||end>text.length||
      !text.slice(start,end).isWellFormed()) throw Error('invalid_span');
  return record.abstractMap.filter(r=>r.start<end && r.end>start).map(r=>({
    start:r.rawStart+(r.token?0:Math.max(0,start-r.start)),
    end:r.rawEnd-(r.token?0:Math.max(0,r.end-end))
  }));
}

// Missing or placeholder text has no evidence spans. No network, inference or decision.
export function abstractStatus(parts,source,at) {
  const result=assembleAbstract(parts.filter(p=>!/^(?:no abstract(?: available)?\.?|\[no abstract\]|无摘要|暂无摘要|n\/a)$/i.test(p.text)));
  return {...result,abstractSource:result.abstract?{source,acquiredAt:at}:null,
    tags:result.abstract?[]:['ABSTRACT_MISSING']};
}
