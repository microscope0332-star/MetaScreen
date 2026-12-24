import {sentences} from './study-roles.mjs';
import {createHash} from 'node:crypto';

export function sourceLines({title,abstract}){
 return [{index:0,field:'title',start:0,text:title},...sentences(abstract??'').map(p=>({...p,field:'abstract'}))];
}
const exact=(v,keys)=>v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).sort().join(',')===keys;
export function panelRequest(records,protocol,instruction,round){
 if(!records.length||records.length>6||![0,1,2].includes(round))throw Error('panel_input');
 const sources=records.map(sourceLines);
 const papers=sources.map((p,j)=>({i:j+1,lines:p.map(l=>[l.index,l.text])}));
 const role=['逐篇对照全部分组，主动定位一项即可成立的最直接排除证据。','独立复核。先查备选方案和例外，再找最明确的排除依据，勿用关键词缺失判否。','重新按题摘确定实际入组对象、研究设计、实际比较和终点。核对是否存在适用的例外。'][round];
 const messages=[{role:'system',content:role+instruction},{role:'user',content:JSON.stringify({protocol,papers})}];
 const validate=x=>{
  if(!exact(x,'rows')||!Array.isArray(x.rows)||x.rows.length!==records.length)return false;
  if(new Set(x.rows.map(r=>r?.i)).size!==x.rows.length)return false;
  return x.rows.every(r=>{
   if(!exact(r,'fail,i,pass,why')||!Number.isInteger(r.i)||r.i<1||r.i>papers.length||typeof r.why!=='string'||!r.why.trim()||r.why.length>300)return false;
   for(const key of ['fail','pass']){
    const v=r[key];
    if(!v||typeof v!=='object'||Array.isArray(v))return false;
    for(const [letter,lines] of Object.entries(v)){
     if(!Object.hasOwn(protocol.groups,letter)||key==='pass'&&!protocol.required.includes(letter)||!Array.isArray(lines)||!lines.length||lines.length>3||
       !lines.every(n=>Number.isInteger(n)&&n>=0&&n<sources[r.i-1].length))return false;
    }
   }
   return Object.keys(r.fail).length<=3&&(!Object.keys(r.fail).length||!Object.keys(r.pass).length);
  });
 };
 validate.requestHash=createHash('sha256').update(JSON.stringify(messages)).digest('hex');
 return {messages,validate,sources};
}

