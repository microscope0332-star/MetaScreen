import fs from 'node:fs';
import path from 'node:path';

export function tokenLimit(value = process.env.METASCREEN_TOKEN_LIMIT ?? 6_000_000) {
  const limit = Number(value);
  if (!Number.isSafeInteger(limit) || limit < 0) throw Error('invalid_token_limit');
  return limit;
}

// Reserve before network I/O. Unknown usage (including a timeout) retains the reservation.
export function ledger(file, limit = tokenLimit()) {
  fs.mkdirSync(path.dirname(file), {recursive:true});
  const ceiling=typeof limit==='function'?limit:()=>limit;
  function read() {
    const state = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file,'utf8')) : {charged:0,calls:0,reported:0};
    if (![state.charged,state.calls,state.reported].every(n=>Number.isSafeInteger(n) && n>=0)) throw Error('invalid_ledger');
    return state;
  }
  function change(fn) {
    const lock = file + '.lock';
    const fd = fs.openSync(lock, 'wx');
    try {
      const state=read();
      fn(state);
      fs.writeFileSync(file+'.tmp',JSON.stringify(state));
      fs.renameSync(file+'.tmp',file);
    } finally { fs.closeSync(fd); fs.unlinkSync(lock); }
  }
  return {
    usage() {
      const {charged}=read();
      return {charged,remaining:Math.max(0,ceiling()-charged)};
    },
    reserve(n) {change(s => {if (s.charged+n > ceiling()) throw Error('quota'); s.charged+=n; s.calls++;});},
    settle(n,used) {change(s => {s.charged+=used-n; s.reported+=used;});}
  };
}

export async function ask(messages, {budget, key, schema, maxTokens=2400, timeout=90000, fetcher=fetch, audit=()=>{}}) {
  if (!key) throw Error('missing_key');
  const body=schema?{model:'deepseek-flash',input:messages,text:{format:{type:'json_schema',name:'criteria',schema}},reasoning:{effort:'none'},max_output_tokens:maxTokens}:
    {model:'deepseek-flash',messages,thinking:{type:'disabled'},response_format:{type:'json_object'},max_tokens:maxTokens,stream:false};
  const reserved=Buffer.byteLength(JSON.stringify(body))+256+maxTokens;
  budget.reserve(reserved);
  let event={status:'network', reserved, usage:null};
  try {
    const res=await fetcher('https://api.deepseek.com/'+(schema?'responses':'chat/completions'),{
      method:'POST',redirect:'error',signal:AbortSignal.timeout(timeout),
      headers:{'Content-Type':'application/json', Authorization:'Bearer '+key},
      body:JSON.stringify(body)
    });
    event.status='HTTP_'+res.status;
    if (!res.ok) throw Error(event.status);
    event.status='invalid_json';
    const data=await res.json();
    const u=data.usage&&{...data.usage,prompt_tokens:data.usage.input_tokens??data.usage.prompt_tokens,completion_tokens:data.usage.output_tokens??data.usage.completion_tokens};
    if (u && [u.prompt_tokens,u.completion_tokens,u.total_tokens].every(x=>Number.isSafeInteger(x)&&x>=0)
        && u.total_tokens===u.prompt_tokens+u.completion_tokens) {
      event.usage={input:u.prompt_tokens,output:u.completion_tokens,total:u.total_tokens};
      budget.settle(reserved,u.total_tokens);
    }
    event.status='invalid_json';
    if (schema?data.status!=='completed':data.choices?.[0]?.finish_reason!=='stop') throw Error('incomplete');
    const value=JSON.parse(schema?(data.output_text||data.output?.flatMap(x=>x.content??[]).map(x=>x.text??'').join('')):data.choices[0].message.content);
    if (!value || Array.isArray(value) || typeof value!=='object') throw Error('shape');
    event.status='ok';
    return value;
  } catch(e) {
    if (['AbortError','TimeoutError'].includes(e.name)) event.status='timeout';
    throw Error(event.status);
  } finally {audit(event);}
}

