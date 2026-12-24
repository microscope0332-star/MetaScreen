import {Readable} from 'node:stream';
import {encodings} from '@metascreen/literature-parser';
import * as library from '../../packages/database/literature.mjs';

const root='/api/projects/:project/literature';
const uuid=/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i;
const digest=/^[0-9a-f]{64}$/;
function check(ok) {if (!ok) throw Error('invalid_request');}
function fields(obj,keys) {
  check(obj && typeof obj==='object' && !Array.isArray(obj) && Object.keys(obj).every(k=>keys.includes(k)));
}
const validString=(s,max)=>typeof s==='string' && s.trim().length>0 && s.length<=max && !s.includes('\0') && s.isWellFormed();
function page({limit='50',offset='0'}) {
  check(typeof limit==='string' && /^[1-9]\d{0,2}$/.test(limit) && +limit<=200);
  check(typeof offset==='string' && /^(?:0|[1-9]\d{0,8})$/.test(offset));
  return {limit:+limit,offset:+offset};
}
function flag(s) {
  check(s===undefined||s==='true'||s==='false');
  return s===undefined?undefined:s==='true';
}

export async function literatureRoutes(app,{db}) {
  app.setErrorHandler((error,req,reply)=>{
    const status=new Map([['not_found',404],['invalid_request',400],['unsupported_format',415],
      ['invalid_encoding',400],['invalid_header',400],['empty_file',400],['review_changed',409],
      ['separate_review_required',409],['primary_in_use',409]]).get(error.message);
    if (!status) throw error;
    return reply.code(status).send({error:{code:error.message,requestId:req.id}});
  });
  app.addHook('preHandler',async req=>{
    const {project,id,batch,group}=req.params;
    check(uuid.test(project) && (!id||uuid.test(id)) && (!batch||uuid.test(batch)) && (!group||digest.test(group)));
    if (!db.prepare('SELECT 1 FROM projects WHERE id=?').get(project)) throw Error('not_found');
    const allowed={
      [root]:['limit','offset','q','batch','missing','all'],
      [root+'/imports']:req.method==='POST'?[]:['limit','offset'],
      [root+'/groups']:['limit','offset','state'],[root+'/export']:['all']
    };
    fields(req.query,allowed[req.routeOptions.url]??[]);
  });
  app.post(root+'/imports',{bodyLimit:90*1024*1024},async(req,reply)=>{
    fields(req.body,['filename','base64','encoding','sourceDatabase']);
    const {filename,base64,encoding,sourceDatabase}=req.body;
    check(validString(filename,240) && !/[\\/:*\r\n]/.test(filename) &&
      (sourceDatabase===undefined||validString(sourceDatabase,160)) && (encoding===undefined||encodings.includes(encoding)));
    check(typeof base64==='string' && base64.length>0);
    const bytes=Buffer.from(base64,'base64');
    if (bytes.length>64*1024*1024) return reply.code(413).send({error:{code:'invalid_body',requestId:req.id}});
    check(bytes.toString('base64')===base64);
    return reply.code(201).send(library.importLiterature(db,req.params.project,bytes,{filename,encoding,sourceDatabase}));
  });
  app.get(root+'/imports',req=>library.batches(db,req.params.project,page(req.query)));
  app.get(root+'/imports/:batch',req=>library.readBatch(db,req.params.project,req.params.batch));
  app.get(root+'/imports/:batch/original',(req,reply)=>{
    const bytes=library.originalBatch(db,req.params.project,req.params.batch);
    return reply.type('application/octet-stream').header('content-disposition','attachment; filename="original.dat"').send(bytes);
  });
  app.get(root+'/stats',req=>library.statistics(db,req.params.project));
  app.get(root,req=>{
    const {q,batch,missing,all}=req.query;
    check((q===undefined||validString(q,1000)) && (batch===undefined||typeof batch==='string' && uuid.test(batch)));
    return library.listRecords(db,req.params.project,{...page(req.query),q,batch,missing:flag(missing),all:flag(all)});
  });
  app.get(root+'/export',(req,reply)=>{
    const rows=library.exportRecords(db,req.params.project,flag(req.query.all)??true);
    return reply.type('application/x-ndjson').header('content-disposition','attachment; filename="literature.ndjson"').send(Readable.from(rows));
  });
  app.get(root+'/groups',req=>{
    const {state}=req.query;
    check([undefined,'pending','merged'].includes(state));
    return library.listGroups(db,req.params.project,{...page(req.query),state});
  });
  app.get(root+'/groups/:group',req=>library.preview(db,req.params.project,req.params.group));
  app.get(root+'/groups/:group/history',req=>library.history(db,req.params.project,req.params.group));
  for (const action of ['confirm','undo']) {
    app.post(root+'/groups/:group/'+action,{bodyLimit:4*1024*1024},req=>{
      fields(req.body,['confirmed','revision','memberIds','primaryId','reason','reviewer']);
      const {confirmed,revision,memberIds,primaryId,reason,reviewer}=req.body;
      check(confirmed===true && Number.isSafeInteger(revision) && revision>=0 && typeof primaryId==='string' &&
        uuid.test(primaryId) && Array.isArray(memberIds) && memberIds.every(id=>typeof id==='string'&&uuid.test(id)) &&
        validString(reason,2000) && validString(reviewer,160));
      return library.reviewGroup(db,req.params.project,req.params.group,action,req.body);
    });
  }
  app.get(root+'/:id',req=>{
    const {project,id}=req.params;
    const result=library.detail(db,project,id);
    const snapshot=db.prepare(`SELECT n.library_id,n.external_record_id,s.category_id,s.at,
        s.raw->>'$.fields.Tags' tags,s.raw->>'$.fields.Memo' memo
        FROM ne_links n JOIN ne_snapshots s USING(project_id,record_id)
        WHERE n.project_id=? AND n.record_id=? ORDER BY s.id DESC LIMIT 1`).get(project,id);
    if(snapshot)result.noteexpress=snapshot;
    return result;
  });
}
