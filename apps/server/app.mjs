import {tokenLimit} from '@metascreen/llm-adapter';
import {workbench} from './workbench.mjs';
import {batchRoutes} from './batches.mjs';
import {screeningRoutes} from './screenings.mjs';
import {literatureRoutes} from './literature.mjs';
import {criteriaRoutes} from './criteria.mjs';
import Fastify, {LogController} from 'fastify';
import serveStatic from '@fastify/static';
import {randomUUID} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {createProject,listProjects,renameProject} from '@metascreen/database';
import {tbiDose} from '@metascreen/moonbit-core';

export function buildApp({db,runtime=null,adapter=null,reviewUrl=null,log=false,extract=null,refine=null,limit=tokenLimit(),usage=null}) {
  const app=Fastify({logger:log,logController:new LogController({disableRequestLogging:true}),requestIdHeader:false,genReqId:()=>randomUUID(),bodyLimit:16384,
    ajv:{customOptions:{coerceTypes:false,removeAdditional:false}}});
  const fail=(reply,status,code)=>reply.code(status).send({error:{code,requestId:reply.request.id}});
  app.addHook('onRequest',async(req,reply)=>{
    reply.header('x-request-id',req.id).header('x-content-type-options','nosniff');
    if(runtime?.desktopSession && req.headers['x-metascreen-session']!==runtime.desktopSession)
      return fail(reply,403,'desktop_session_required');
    const host=req.headers.host??'';
    if(!/^(127\.0\.0\.1|localhost)(:\d+)?$/.test(host))return fail(reply,403,'invalid_host');
    if(req.method==='POST'&&req.headers.origin!=='http://'+host)return fail(reply,403,'invalid_origin');
  });
  app.addHook('onResponse',async(req,reply)=>{
    req.log.info({route:req.routeOptions.url,status:reply.statusCode},'request completed');
  });
  app.setErrorHandler((error,req,reply)=>{
    if(error.message==='project_changed')return fail(reply,409,'project_changed');
    if(error.validation||error.statusCode===400||error.message==='invalid_project')return fail(reply,400,'invalid_request');
    if([413,415].includes(error.statusCode))return fail(reply,error.statusCode,'invalid_body');
    req.log.error({requestId:req.id},'request failed');return fail(reply,500,'internal_error');
  });
  app.setNotFoundHandler((req,reply)=>fail(reply,404,'not_found'));
  app.get('/api/health',()=>({status:'ok',database:db.prepare('SELECT sqlite_version() AS version').get().version,
    contractVersion:1,core:'MoonBit / JavaScript',reviewUrl}));
  app.get('/api/projects',()=>listProjects(db));
  app.get('/api/demo',async(req,reply)=>{
    if(!reviewUrl)return fail(reply,503,'review_unavailable');
    const response=await fetch(reviewUrl+'/state',{signal:AbortSignal.timeout(4000)});
    if(!response.ok)return fail(reply,503,'review_unavailable');
    const s=await response.json();
    const counts={TRUE:0,FALSE:0,UNKNOWN:0};
    for(const d of Object.values(s.decisions))counts[d.truth]++;
    return {records:s.records.map(({id,title,year})=>({id,title,year})),counts,reviewed:Object.keys(s.manual).length,
      approved:s.review.approved,criteria:s.candidate.atoms.length,source:s.candidate.method,limit:s.limit,live:s.liveAvailable};
  });
  app.post('/api/projects',{schema:{body:{type:'object',additionalProperties:false,required:['name'],properties:{name:{type:'string',minLength:1,maxLength:160}}}}},
    (req,reply)=>reply.code(201).send(createProject(db,req.body.name)));
  app.post('/api/projects/:id/rename',{schema:{body:{type:'object',additionalProperties:false,required:['name','previousName'],
    properties:{name:{type:'string',minLength:1,maxLength:160},previousName:{type:'string',minLength:1,maxLength:160}}}}},
    (req,reply)=>renameProject(db,req.params.id,req.body.name,req.body.previousName)??fail(reply,404,'not_found'));
  app.post('/api/core/tbi',{schema:{body:{type:'object',additionalProperties:false,required:['doseGy'],
    properties:{doseGy:{anyOf:[{type:'number',minimum:0},{type:'null'}]}}}}},
    req=>({truth:['FALSE','UNKNOWN','TRUE'][tbiDose(req.body.doseGy!==null,req.body.doseGy??0)],clause:'tbi_total_gy_gte_12'}));
  app.register(async scope=>criteriaRoutes(scope,{db,extract,refine,limit,quota:runtime?.quota}));
  app.register(workbench,{db,runtime,adapter,limit,usage});
  app.register(literatureRoutes,{db});
  app.register(screeningRoutes,{db,adapter});
  app.register(batchRoutes,{db,adapter});
  registerWeb(app,fileURLToPath(new URL('../web/dist/',import.meta.url)));
  return app;
}

// Desktop bundles have deterministic timestamps. Two different entry pages
// can have the same byte length and therefore the same weak static ETag.
export function registerWeb(app,root) {
  app.register(serveStatic,{root,etag:false,lastModified:false,cacheControl:false,
    setHeaders(reply){reply.header('Cache-Control','no-store');}
  });
}

