import {test} from 'node:test';
import assert from 'node:assert/strict';
import {randomBytes} from 'node:crypto';
import {openDatabase} from '@metascreen/database';
import {buildApp} from '../../apps/server/app.mjs';

test('desktop only accepts requests from its own window and never returns the session value',async t=>{
 const db=openDatabase(':memory:');
 const session=randomBytes(32).toString('hex');
 const app=buildApp({db,runtime:{desktopSession:session}});
 t.after(async()=>{await app.close();db.close();});
 const headers={host:'127.0.0.1:47833','x-metascreen-session':session};
 for(const path of ['/api/projects','/api/health','/api/local','/']){
   const blocked=await app.inject(path);
   assert.equal(blocked.statusCode,403);
   assert.equal((await app.inject({url:path,headers:{...headers,'x-metascreen-session':'wrong'}})).statusCode,403);
 }
 for(const path of ['/api/health','/api/local','/api/projects']){
   const reply=await app.inject({url:path,headers});
   assert.equal(reply.statusCode,200);
   assert(!reply.body.includes(session));
 }
 const create=origin=>app.inject({url:'/api/projects',method:'POST',headers:{...headers,origin},payload:{name:'Offline test'}});
 assert.equal((await create('http://localhost:9999')).statusCode,403);
 assert.equal((await create('http://127.0.0.1:47833')).statusCode,201);
});
