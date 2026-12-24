import {createHash} from 'node:crypto';
import {setTimeout as delay} from 'node:timers/promises';

const official='https://api.deepseek.com';
const retryable=new Set(['timeout','network','rate_limit','server']);
function failure(status) {
  if (status===429) return 'rate_limit';
  if (status===408) return 'timeout';
  if (status===401 || status===403) return 'authentication';
  if (status===402) return 'balance';
  return status>=500?'server':'request';
}
function tokens(usage) {
  if (!usage) return null;
  const {prompt_tokens:input,completion_tokens:output,total_tokens:total}=usage;
  return [input,output,total].every(n=>Number.isSafeInteger(n)&&n>=0) && input+output===total
    ? {input,output,total}:null;
}

// The DeepSeek credential never follows a custom endpoint or a redirect.
export function screeningModel({env=process.env,budget,fetcher=fetch,audit=()=>{},sleep=delay,maxOutputTokens=8192}={}) {
  const url=new URL(env.METASCREEN_LLM_BASE_URL || official);
  const local=['localhost','127.0.0.1','[::1]'].includes(url.hostname);
  const deepseek=url.origin===official;
  const model=env.METASCREEN_LLM_MODEL || 'deepseek-flash';
  const key=deepseek?env.METASCREEN_DEEPSEEK_API_KEY:env.METASCREEN_LLM_API_KEY;
  const timeout=Number(env.METASCREEN_LLM_TIMEOUT_MS??45000);
  const retries=Number(env.METASCREEN_LLM_RETRIES??1);
  if (!Number.isSafeInteger(maxOutputTokens)||maxOutputTokens<1||maxOutputTokens>8192||url.username || url.password || url.search || url.hash ||
      !(url.protocol==='https:' || (local && url.protocol==='http:')) ||
      !/^[a-z0-9_.:/-]{1,150}$/i.test(model) || !Number.isSafeInteger(timeout) || timeout<1 || timeout>180000 ||
      !Number.isInteger(retries) || retries<0 || retries>3) throw Error('invalid_llm_config');
  url.pathname=url.pathname.replace(/\/+$/,'')+'/chat/completions';
  const parameters={stream:false,response_format:{type:'json_object'},max_tokens:maxOutputTokens,...(deepseek?{thinking:{type:'disabled'}}:{})};
  return Object.freeze({
    endpointHash:createHash('sha256').update(url.href).digest('hex'),parameters,
    model,provider:url.origin,ready:Boolean(key || local),
    async request(messages,validate,batch) {
      const events=[];
      if (!key && !local) return {error:'missing_key',events};
      const payload=JSON.stringify({model,messages,...parameters});
      const limit=batch?0:retries;
      const reserved=Buffer.byteLength(payload)+256+maxOutputTokens;
      for (let n=0;n<=limit;n++) {
        if (batch) batch.beforeSend(reserved,()=>budget?.reserve(reserved));
        else {
          try {budget?.reserve(reserved);}
          catch {return {error:'quota',events};}
        }
        const event={attempt:n+1,status:'network',usage:null};
        const start=performance.now();
        let value,wait=250*2**n;
        try {
          const response=await fetcher(url.href,{method:'POST',redirect:'error',signal:AbortSignal.timeout(batch?.timeoutMs??timeout),
            headers:{'Content-Type':'application/json',...(key?{Authorization:'Bearer '+key}:{})},body:payload});
          if (!response.ok) {
            event.status=failure(response.status);
            const header=response.headers?.get('retry-after');
            const ms=Number.isFinite(Number(header))?Number(header)*1000:Date.parse(header)-Date.now();
            if (Number.isFinite(ms) && ms>0) wait=event.retryAfterMs=Math.min(86400000,Math.ceil(ms));
            await response.body?.cancel();
          } else {
            event.status='invalid_json';
            const raw=await response.text();
            if (raw.length>2000000 || (key && raw.includes(key))) {
              event.status='unsafe_response';
            } else {
              const data=JSON.parse(raw);
              if (typeof data?.model==='string' && /^[a-z0-9_.:/-]{1,150}$/i.test(data.model)) event.reportedModel=data.model;
              event.usage=tokens(data?.usage);
              if (event.usage) budget?.settle(reserved,event.usage.total);
              const choice=data?.choices?.[0];
              if (choice?.message?.refusal || choice?.finish_reason==='content_filter') event.status='refused';
              else if (choice?.finish_reason!=='stop') event.status='incomplete';
              else {
                value=JSON.parse(choice.message.content);
                event.status=key && JSON.stringify(value).includes(key)?'unsafe_response':validate(value)?'ok':'schema';
                if(event.status==='schema' && validate.issue) event.validationCode=validate.issue;
              }
            }
          }
        } catch (e) {
          if (['AbortError','TimeoutError'].includes(e.name)) event.status='timeout';
        }
        event.durationMs=Math.round(performance.now()-start);
        events.push(event);
        audit({...event});
        if (event.status==='ok') return {value,events};
        if (!retryable.has(event.status) || n===limit) return {error:event.status,events};
        await sleep(wait);
      }
    }
  });
}
