import {randomUUID} from 'node:crypto';
import {transaction} from './index.mjs';

export function projectDocuments(db,project){
  if(!db.prepare('SELECT 1 FROM projects WHERE id=?').get(project))throw Error('not_found');
  return db.prepare('SELECT id, filename, sha256, created_at AS createdAt FROM criteria_documents WHERE project_id=? ORDER BY rowid DESC').all(project);
}
export function documentInfo(db,project,id){
  const row=db.prepare('SELECT d.filename,d.sha256,s.blocks FROM criteria_documents d JOIN criteria_sources s ON s.document_id=d.id WHERE d.project_id=? AND d.id=?').get(project,id);
  if(!row)throw Error('not_found');
  return {id,filename:row.filename,sha256:row.sha256,blocks:JSON.parse(row.blocks)};
}
export function versions(db,id){
  return db.prepare("SELECT version,id,json_extract(payload,'$.status') AS status,json_extract(payload,'$.createdAt') AS createdAt FROM criteria_versions WHERE document_id=? ORDER BY version DESC").all(id);
}
export function readVersion(db,id,version){
  const row=db.prepare('SELECT version,id,payload FROM criteria_versions WHERE document_id=? AND version=?').get(id,version);
  if(!row)throw Error('not_found');
  return {id:row.id,version:row.version,...JSON.parse(row.payload)};
}
function insertVersion(db,doc,version,ir,status){
  const id=randomUUID(),payload={status,createdAt:new Date().toISOString(),ir};
  db.prepare('INSERT INTO criteria_versions(id,document_id,version,payload) VALUES(?,?,?,?)').run(id,doc,version,JSON.stringify(payload));
  const {project}=db.prepare('SELECT project_id project FROM criteria_documents WHERE id=?').get(doc);
  const last=db.prepare("SELECT id,payload FROM criteria_versions WHERE document_id=? AND version<? AND payload->>'status'='locked' ORDER BY version DESC LIMIT 1").get(doc,version);
  const changed=last?differences(JSON.parse(last.payload).ir,ir).map(({kind,key})=>({kind,key})):[];
  db.prepare('INSERT INTO audit_logs(project_id,at,event,details) VALUES(?,?,?,?)')
    .run(project,Date.now(),'criteria_'+status,JSON.stringify({documentId:doc,id,version,previousLocked:last?.id,changed,
      reevaluate:status==='locked' && last?'all':'none'}));
  return {id,version,...payload};
}
export function importDocument(db,project,bytes,source,ir){
  return transaction(db,()=>{
    projectDocuments(db,project);
    const existing=db.prepare('SELECT id FROM criteria_documents WHERE project_id=? AND sha256=? ORDER BY rowid LIMIT 1').get(project,source.sha256);
    if(existing)return existing.id;
    const id=randomUUID();
    db.prepare('INSERT INTO criteria_documents VALUES(?,?,?,?,?)').run(id,project,source.filename,source.sha256,new Date().toISOString());
    db.prepare('INSERT INTO criteria_sources VALUES(?,?,?)').run(id,bytes,JSON.stringify(source.blocks));
    insertVersion(db,id,1,ir,'draft');
    return id;
  });
}
export function appendVersion(db,id,base,action,prepare){
  return transaction(db,()=>{
    const latest=versions(db,id)[0];
    if(latest?.version!==base)throw Error('version_conflict');
    if((action==='fork')!==(latest.status==='locked'))throw Error('version_locked');
    const previous=readVersion(db,id,base);
    return insertVersion(db,id,base+1,prepare(previous.ir),action==='lock'?'locked':'draft');
  });
}
export function differences(a,b){
  const changes=[];
  for(const key of ['framework','tree','method','reviewCards'])if(JSON.stringify(a[key])!==JSON.stringify(b[key]))changes.push({kind:key,key,before:a[key],after:b[key]});
  for(const [kind,field] of [['rules','id'],['tags','reasonCode'],['questions','id']]){
    const index=ir=>new Map(ir[kind].map(row=>[row[field],row]));
    const before=index(a),after=index(b);
    for(const key of new Set([...before.keys(),...after.keys()])){
      const first=before.get(key)??null,last=after.get(key)??null;
      if(JSON.stringify(first)!==JSON.stringify(last))changes.push({kind,key,before:first,after:last});
    }
  }
  return changes;
}
