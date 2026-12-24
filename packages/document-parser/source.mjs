import {execFile} from 'node:child_process';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';

const reader=fileURLToPath(new URL('./read-docx.ps1',import.meta.url));
function word(bytes) {
  return new Promise((resolve,reject)=>{
    const native=process.env.METASCREEN_NATIVE_DOCX==='1';
    const command=native?fileURLToPath(new URL('./DocxReader.exe',import.meta.url)):'pwsh';
    const child=execFile(command,native?[]:['-NoProfile','-NonInteractive','-File',reader],{
      env:{SystemRoot:process.env.SystemRoot,PATH:process.env.PATH,TEMP:process.env.TEMP},
      windowsHide:true,timeout:20000,maxBuffer:4*1024*1024,encoding:'utf8'
    },(error,stdout)=>{
      if(error)return reject(Error('unreadable_docx'));
      try {resolve(JSON.parse(stdout));} catch {reject(Error('unreadable_docx'));}
    });
    child.stdin.on('error',()=>{});child.stdin.end(bytes.toString('base64'));
  });
}
export async function parseSource(filename,bytes) {
  if(typeof filename!=='string'||!filename.trim()||filename.length>200||/[\\/\x00-\x1f]/u.test(filename))throw Error('invalid_filename');
  if(!Buffer.isBuffer(bytes)||bytes.length>2*1024*1024)throw Error('document_size');
  if(!bytes.length)throw Error('empty_document');
  let blocks;
  if(/\.docx$/i.test(filename))blocks=await word(bytes);
  else if(/\.(txt|md|markdown)$/i.test(filename)){
    let content;
    try {
      const encoding=bytes[0]===255&&bytes[1]===254?'utf-16le':bytes[0]===254&&bytes[1]===255?'utf-16be':'utf-8';
      content=new TextDecoder(encoding,{fatal:true}).decode(bytes);
      if(content.includes('\0'))throw Error();
    }catch{throw Error('invalid_text_encoding');}
    blocks=content.split(/\r\n|\n|\r/).map((text,i)=>({text,location:'行 '+(i+1)})).filter(b=>b.text.trim());
  }else throw Error('unsupported_format');
  if(!blocks.length)throw Error('empty_document');
  if(blocks.length>400||blocks.reduce((n,b)=>n+b.text.length,0)>60000)throw Error('document_size');
  const path=[];
  blocks.forEach((b,index)=>{
    b.index=index;
    const title=b.text.trim().replace(/^#{1,6}\s*/,'').replace(/[:：]\s*$/,'');
    const sectionTitle=/^(纳入标准|排除标准|补充(?:要求|分析)?|inclusion(?: criteria)?|exclusion(?: criteria)?|supplementary analyses)$/i.test(title);
    const heading=sectionTitle||/^#{1,6}\s/.test(b.text)||/heading|标题/i.test(b.style??'');
    if(heading){
      const markdown=b.text.match(/^(#{1,6})\s/);
      const rank=markdown?.[1].length??Number(b.style?.match(/\d+/)?.[0]??1);
      while(path.length&&path.at(-1).rank>=rank)path.pop();
      path.push({rank,title});
    }
    b.heading=heading;b.sectionTitle=sectionTitle;b.section=path.at(-1)?.title??'';
    b.headingPath=path.map(entry=>entry.title);
  });
  return {sha256:createHash('sha256').update(bytes).digest('hex'),filename,blocks};
}
