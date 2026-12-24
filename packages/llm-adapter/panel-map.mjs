import {panelRequest} from './panel-screen.mjs';
// One JSON object per temporary index. A signed rule key binds a finding
// directly to its verbatim title or abstract sentence IDs.
export function mappedRequest(records,protocol,instruction,round){
 const req=panelRequest(records,protocol,instruction,round);
 function decode(x){
  if(!x||typeof x!=='object'||Array.isArray(x)||Object.keys(x).length!==records.length)return;
  const rows=[];
  for(const [index] of records.entries()){
   const row=x[index+1];
   if(!row||typeof row!=='object'||Array.isArray(row))return;
   const pass={},fail={};
   for(const [key,lines] of Object.entries(row)){
    if(!/^[+-][A-Z]$/.test(key))return;
    (key[0]==='-'?fail:pass)[key.slice(1)]=lines;
   }
   rows.push({i:index+1,fail,pass,why:'mapped'});
  }
  return req.validate({rows})?{rows}:undefined;
 }
 function validate(x){return Boolean(decode(x));}
 validate.requestHash=req.validate.requestHash;
 return {...req,validate,decode};
}
export function decodeFlat(x,req,n){
 if(!x||typeof x!=='object'||Array.isArray(x)||Object.keys(x).length!==n)return;
 const rows=[];
 for(let i=1;i<=n;i++){
  const entry=x[i];
  if(!entry||Array.isArray(entry)||typeof entry!=='object')return;
  const pass={},fail={};
  if(Object.hasOwn(entry,'OK')){
   if(Object.keys(entry).length!==1||!Array.isArray(entry.OK)||entry.OK.length!==5)return;
   for(const [k,key] of [...'PICOD'].entries())pass[key]=[entry.OK[k]];
  }else for(const [key,lines] of Object.entries(entry)){
   if(!/^[A-Z]$/.test(key))return;
   fail[key]=lines;
  }
  rows.push({i,pass,fail,why:'mapped'});
 }
 return req.validate({rows})?{rows}:undefined;
}
export function decodeChoice(x,req,n){
 if(!x||typeof x!=='object'||Array.isArray(x)||Object.keys(x).length!==n)return;
 const rows=[];
 for(let i=1;i<=n;i++){
  if(!Array.isArray(x[i]))return;
  const [k,...ids]=x[i],pass={},fail={};
  if(k==='U'){if(ids.length)return;}
  else if(k==='Y'){
    if(ids.length!==5)return;
    for(const [j,g] of [...'PICOD'].entries())pass[g]=[ids[j]];
  }else{
    if(typeof k!=='string'||!/^[A-Z]$/.test(k))return;
    fail[k]=ids;
  }
  rows.push({i,pass,fail,why:'choice'});
 }
 return req.validate({rows})?{rows}:undefined;
}
