import {fork} from 'node:child_process';
import {once} from 'node:events';
import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
const env=Object.fromEntries(Object.entries(process.env).filter(([k])=>!/^METASCREEN_|^NODE_PATH|^MS09_/i.test(k)));
env.METASCREEN_WORKBENCH_PORT='0';
const observer="import {subscribe} from 'node:diagnostics_channel';subscribe('http.server.response.finish',({request,response})=>{if(response.statusCode>=400) console.log('smoke request',request.url.split('?')[0],response.statusCode)})";
const p=fork('apps/server/main.mjs',[],{env,windowsHide:true,execArgv:['--import=data:text/javascript,'+encodeURIComponent(observer)]});
let browser;
try{
 const [{address}]=await Promise.race([once(p,'message',{signal:AbortSignal.timeout(25000)}),once(p,'exit').then(()=>{throw Error('early exit')})]);
 const api=async(route,body)=>{const r=await fetch(address+'/api/'+route,body?{method:'POST',headers:{origin:address,'content-type':'application/json'},body:JSON.stringify(body)}:{});assert(r.ok);return r.json()};
 assert.equal((await api('health')).reviewUrl,null);
 assert.deepEqual(await api('projects'),[]);
 assert.equal((await api('core/tbi',{doseGy:12})).truth,'TRUE');
 await api('projects',{name:'Release smoke'});
 assert.equal((await api('projects')).length,1);
 browser=await chromium.launch({channel:'msedge',headless:true});
 const page=await browser.newPage();
 const errors=[];page.on('response',r=>{if(r.status()>=400)errors.push(new URL(r.url()).pathname)});page.on('pageerror',e=>errors.push(e.message));
 await page.goto(address);await page.getByText('Release smoke',{exact:false}).first().waitFor({state:'attached',timeout:10000});
 await page.waitForLoadState('networkidle');assert.deepEqual(errors,[]);console.log('health, clean DB, create, MoonBit, Edge PASS');
}finally{await browser?.close();p.kill();}

