// npm run build && npm run build:pages && node tests/phase_14/browser.mjs
import {chromium} from 'playwright-core';
import {buildApp} from '../../apps/server/app.mjs';
import {openDatabase} from '@metascreen/database';
import {createServer} from 'node:http';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {once} from 'node:events';

const db=openDatabase(':memory:');
const app=buildApp({db});
const site=createServer((req,res)=>{
  const name=req.url==='/MetaScreen/'?'index.html':req.url.slice('/MetaScreen/'.length);
  if(!/^(index\.html|assets\/[\w.-]+\.(js|css))$/.test(name))return res.writeHead(404).end();
  res.setHeader('Content-Type',name.endsWith('.js')?'text/javascript':name.endsWith('.css')?'text/css':'text/html');
  res.end(readFileSync('dist/pages/'+name));
});
const browser=await chromium.launch({channel:'msedge',headless:true});
try{
  const workbench=await app.listen({host:'127.0.0.1',port:0});
  site.listen(0,'127.0.0.1');
  await once(site,'listening');
  const url=process.argv[2]??('http://127.0.0.1:'+site.address().port+'/MetaScreen/');
  for(const width of [1280,375,1366]){
    const desktop=width===1366;
    const p=await browser.newPage({viewport:{width,height:900}});
    p.setDefaultTimeout(8000);
    const errors=[],requests=[];
    p.on('pageerror',e=>errors.push(e.message));
    p.on('request',r=>requests.push(r.url()));
    const click=name=>p.getByRole('button',{name,exact:true}).click();
    const counts=async expected=>assert.deepEqual(await p.locator('.lab-count b').allTextContents(),expected.split(''));
    await p.goto(desktop?workbench:url);
    if(desktop)await p.getByText('体验离线筛选').click();
    await p.locator('.lab-detail mark').waitFor();
    if(!desktop)assert(requests.every(x=>x.startsWith(url)&&!x.includes('/api/')));
    const before=requests.length;
    await p.context().setOffline(true);
    if(process.env.LAB_SCREENSHOTS)await p.screenshot({path:process.env.LAB_SCREENSHOTS+'/'+width+'.png',fullPage:true});
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    assert.equal(await p.locator('.lab-detail mark').innerText(),'retrospective cohort');
    await counts('132');
    await p.getByLabel('回顾性队列').check();
    await counts('222');
    await click('复核');
    await counts('123');
    await p.getByLabel('定性研究').check();
    await counts('213');
    await click('撤销');
    await counts('312');
    await click('试填一条');
    await p.locator('input[name=title]').fill('=Test: a case report');
    await click('立即判断');
    await counts('322');
    const file=p.waitForEvent('download');
    await click('导出 CSV');
    const csv=readFileSync(await (await file).path(),'utf8');
    assert(csv.includes("\"'=Test: a case report\""));
    assert.equal(csv.split('\r\n').length,8);
    await click('重置');
    await counts('132');
    await p.locator('.lab-report summary').click();
    const report=p.locator('.lab-report');
    assert.match(await report.innerText(),/参考纳入保留率/);
    await report.getByLabel('研究主题').selectOption('ecm');
    await report.getByLabel('统计范围').selectOption('abstract');
    assert.match(await report.innerText(),/共 1522 条/);
    assert.match(await report.innerText(),/86\.67%/);
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    assert.deepEqual(requests.slice(before),[]);
    assert.deepEqual(errors,[]);
    await p.context().setOffline(false);
    if(desktop){
      await p.getByText('返回工作台').click();
      await p.getByLabel('项目名称').waitFor();
    }
    await p.close();
    console.log('PASS',desktop?'workbench':'pages',width);
  }
} finally {
  await browser.close();
  site.close();
  await app.close();
  db.close();
}
