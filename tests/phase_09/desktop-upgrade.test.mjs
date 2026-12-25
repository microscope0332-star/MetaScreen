import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, utimesSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import fastify from 'fastify';
import serveStatic from '@fastify/static';
import { registerWeb } from '../../apps/server/app.mjs';

test('a desktop upgrade cannot return 304 for an obsolete entry page of the same size and timestamp',async t=>{
  const root=mkdtempSync(join(tmpdir(),'metascreen-upgrade-'));
  const previous=fastify(),current=fastify();
  t.after(async()=>{
    await previous.close();
    await current.close();
    rmSync(root,{recursive:true,force:true});
  });
  const html=join(root,'index.html');
  const write=version=>{
    writeFileSync(html,'<script type="module" src="/'+version+'.js"></script>');
    utimesSync(html,1700000000,1700000000);
  };
  write('old');
  previous.register(serveStatic,{root});
  const cached=await previous.inject('/');
  assert.ok(cached.headers.etag);
  const headers={'if-none-match':cached.headers.etag,'if-modified-since':cached.headers['last-modified']};
  write('new');
  writeFileSync(join(root,'new.js'),'export {};');
  assert.equal((await previous.inject({url:'/',headers})).statusCode,304);
  registerWeb(current,root);
  for (const url of ['/','/?build=updated','/index.html']){
    const response=await current.inject({url,headers});
    assert.equal(response.statusCode,200);
    assert.match(response.body,/new\.js/);
    assert.equal(response.headers['cache-control'],'no-store');
    assert.equal(response.headers.etag,undefined);
    assert.equal(response.headers['last-modified'],undefined);
  }
  assert.equal((await current.inject('/new.js')).statusCode,200);
  assert.equal((await current.inject('/old.js')).statusCode,404);
});
