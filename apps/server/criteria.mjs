import {parseSource} from '../../packages/document-parser/source.mjs';
import {validateCriteria} from '@metascreen/moonbit-core';
import {draft,reviewDraft,annotate,recoverLegacyDraft} from '../../packages/document-parser/rules.mjs';
import {projectDocuments,documentInfo,importDocument,versions,readVersion,appendVersion,differences} from '../../packages/database/criteria.mjs';

const codes={
  not_found:404,version_conflict:409,version_locked:409,unresolved_review:409,quota:429,
  missing_key:503,document_size:413,unsupported_format:415,invalid_extraction:422,invalid_json:502,network:502,timeout:504
};
const bad=new Set(['invalid_request','invalid_ir','invalid_rule','invalid_tree','invalid_questions','invalid_tags','invalid_filename','invalid_text_encoding','unreadable_docx','empty_document']);
export function criteriaRoutes(app,{db,extract,refine,limit,quota}){
  app.setErrorHandler((err,req,reply)=>{
    let code=err.message;
    if(/^HTTP_\d+$/.test(code))code='provider_failed';
    const status=codes[code]??(code==='provider_failed'?502:bad.has(code)?400:err.statusCode??500);
    if(status===500)code='internal_error';
    if(status===413)code='document_size';
    reply.code(status).send({error:{code,requestId:req.id}});
  });
  const root='/api/projects/:project/documents', base=root+'/:doc';
  const source=req=>documentInfo(db,req.params.project,req.params.doc);
  app.get(root,req=>projectDocuments(db,req.params.project));
  app.post(root,{bodyLimit:3*1024*1024},async(req,reply)=>{
    projectDocuments(db,req.params.project);
    const {filename,base64}=req.body??{};
    if(typeof base64!=='string'||!base64.length)throw Error('invalid_request');
    const bytes=Buffer.from(base64,'base64');
    if(bytes.toString('base64')!==base64)throw Error('invalid_request');
    const parsed=await parseSource(filename,bytes);
    const id=importDocument(db,req.params.project,bytes,parsed,draft(parsed));
    return reply.code(201).send({id});
  });
  app.get(base,req=>({source:source(req),versions:versions(db,req.params.doc),live:!!extract,limit:quota?.read()??limit}));
  app.get(base+'/original',(req,reply)=>{
    const doc=source(req);
    const row=db.prepare('SELECT original FROM criteria_sources WHERE document_id=?').get(doc.id);
    return reply.header('content-disposition',"attachment; filename*=UTF-8''"+encodeURIComponent(doc.filename)).type('application/octet-stream').send(Buffer.from(row.original));
  });
  app.get(base+'/versions/:version',req=>{
    const doc=source(req);
    return readVersion(db,doc.id,Number(req.params.version));
  });
  app.get(base+'/diff',req=>{
    const doc=source(req);
    const a=readVersion(db,doc.id,Number(req.query.from)),b=readVersion(db,doc.id,Number(req.query.to));
    return {from:a.version,to:b.version,status:[a.status,b.status],changes:differences(a.ir,b.ir)};
  });
  const pending=new Map();
  // Explicit POST on opening the current document. Historical GETs remain read-only.
  app.post(base+'/prepare',req=>{
    const doc=source(req), head=versions(db,doc.id)[0];
    if(head.status!=='draft'||pending.has(doc.id))return {changed:false};
    const previous=readVersion(db,doc.id,head.version).ir;
    const ir=recoverLegacyDraft(doc,previous);
    if(!ir)return {changed:false};
    const saved=appendVersion(db,doc.id,head.version,'local',()=>ir);
    return {changed:true,version:saved.version};
  });
  app.get(base+'/progress',req=>{
    const id=source(req).id;
    return {phase:pending.get(id)??null,version:versions(db,id)[0].version};
  });
  app.post(base+'/versions',{bodyLimit:4*1024*1024},async req=>{
    const doc=source(req),{baseVersion,action,ir,confirmed}=req.body??{};
    if(!Number.isSafeInteger(baseVersion)||!['extract','refine','save','lock','fork','local'].includes(action))throw Error('invalid_request');
    if(action==='extract'||action==='refine'){
      if(confirmed!==true)throw Error('invalid_request');
      if(!(action==='refine'?refine:extract))throw Error('missing_key');
      const head=versions(db,doc.id)[0];
      if(head.version!==baseVersion||pending.has(doc.id))throw Error('version_conflict');
      if(head.status==='locked')throw Error('version_locked');
      pending.set(doc.id,action);
      const observe=step=>{if(['tree_rejected','tree_repaired','questions'].includes(step))pending.set(doc.id,step)};
      try{
        const next=action==='refine'?await refine(doc,readVersion(db,doc.id,baseVersion).ir):await extract(doc,observe);
        return appendVersion(db,doc.id,baseVersion,action,()=>next);
      }finally{pending.delete(doc.id);}
    }
    return appendVersion(db,doc.id,baseVersion,action,previous=>{
      if(action==='fork')return previous;
      if(action==='local')return draft(doc);
      if(action==='lock'&&confirmed!==true)throw Error('invalid_request');
      if(!Array.isArray(ir?.rules)||ir.rules.some(r=>!r||typeof r.id!=='string'))throw Error('invalid_ir');
      for(const rule of ir.rules)rule.reasonCode=annotate(rule).reasonCode;
      const reviewed=reviewDraft(ir,previous,doc,action==='lock');
      if(action==='lock'){
        if(req.body.activate===true) for(const tag of reviewed.tags)if(tag.status==='suggested')tag.status='enabled';
        const probe={id:'00000000-0000-4000-8000-000000000000',version:baseVersion,status:'locked',ir:reviewed};
        if(!validateCriteria(probe).valid)throw Error('invalid_rule');
      }
      return reviewed;
    });
  });
}
