import {createHash,randomUUID} from 'node:crypto';
import {audit} from './hybrid.mjs';
import {transaction} from './index.mjs';
import {parseLiterature} from '@metascreen/literature-parser';
import {matchData,duplicateGroups} from '@metascreen/moonbit-core';

const required=value=>{
  if (!value) throw Error('not_found');
  return value;
};
const batchColumns='id,filename,format,encoding,created_at AS createdAt,sha256,total,imported,total-imported AS failed';
export function importLiterature(db,project,bytes,options) {
  const batch=parseLiterature(bytes,{...options,projectId:project});
  const {importBatchId:id,format,encoding,at}=batch;
  const sha256=createHash('sha256').update(bytes).digest('hex');
  return transaction(db,()=>{
    db.prepare('INSERT INTO literature_imports VALUES (?,?,?,?,?,?,?,?,0,0,?)')
      .run(id,project,options.filename,format,encoding,at,sha256,bytes,'[]');
    const insert=db.prepare('INSERT INTO literature_records(id,project_id,external_id,title,abstract,payload,batch_id,ordinal,match_data) VALUES (?,?,?,?,?,?,?,?,?)');
    let total=0,imported=0;
    const failures=[];
    for (const {index,record:r,error} of batch.entries) {
      total++;
      if (error) {failures.push({index,reason:error});continue;}
      insert.run(r.id,project,r.externalId,r.title,r.abstract,JSON.stringify(r),id,index,JSON.stringify(matchData(r)));
      imported++;
    }
    db.prepare('UPDATE literature_imports SET total=?,imported=?,failures=? WHERE project_id=? AND id=?')
      .run(total,imported,JSON.stringify(failures),project,id);
    audit(db,project,null,'literature_import',{batchId:id,total,imported,failed:failures.length});
    return readBatch(db,project,id);
  });
}
export function readBatch(db,project,id) {
  const row=required(db.prepare('SELECT '+batchColumns+',failures FROM literature_imports WHERE project_id=? AND id=?').get(project,id));
  return {...row,failures:JSON.parse(row.failures)};
}
export function originalBatch(db,project,id) {
  return Buffer.from(required(db.prepare('SELECT original FROM literature_imports WHERE project_id=? AND id=?').get(project,id)).original);
}
export function batches(db,project,{limit,offset}) {
  return db.prepare('SELECT '+batchColumns+' FROM literature_imports WHERE project_id=? ORDER BY rowid DESC LIMIT ? OFFSET ?').all(project,limit,offset);
}

const join=' FROM literature_records r LEFT JOIN literature_links l ON l.project_id=r.project_id AND l.source_id=r.id WHERE r.project_id=?';
export function statistics(db,project) {
  return db.prepare('SELECT count(*) AS total,count(*) FILTER (WHERE l.source_id IS NULL) AS active,'+
    'count(l.source_id) AS merged,count(*) FILTER (WHERE r.abstract IS NULL) AS missingAbstract,'+
    'count(*) FILTER (WHERE r.abstract IS NULL AND l.source_id IS NULL) AS activeMissingAbstract'+join).get(project);
}
export function listRecords(db,project,{limit,offset,q,batch,missing,all}) {
  let sql=join;
  const args=[project];
  if (!all) sql+=' AND l.source_id IS NULL';
  if (batch) {sql+=' AND r.batch_id=?';args.push(batch);}
  if (missing!==undefined) sql+=missing?' AND r.abstract IS NULL':' AND r.abstract IS NOT NULL';
  if (q) {
    sql+=' AND (instr(lower(r.title),lower(?))>0 OR instr(lower(r.abstract),lower(?))>0)';
    args.push(q,q);
  }
  const {total}=db.prepare('SELECT count(*) AS total'+sql).get(...args);
  const items=db.prepare('SELECT r.id,r.title,r.external_id AS externalId,r.batch_id AS importBatchId,r.ordinal,'+
    'r.abstract IS NULL AS missingAbstract,l.primary_id AS primaryId,r.match_data'+sql+
    ' ORDER BY r.rowid LIMIT ? OFFSET ?').all(...args,limit,offset).map(({match_data,missingAbstract,...item})=>{
      const {doi,pmid,year}=JSON.parse(match_data??'{}');
      return {...item,doi:doi||null,pmid:pmid||null,year:year??null,missingAbstract:!!missingAbstract};
    });
  return {total,items};
}
export function detail(db,project,id) {
  const row=required(db.prepare('SELECT r.payload,l.primary_id AS primaryId'+join+' AND r.id=?').get(project,id));
  const sources=db.prepare('SELECT r.id,l.group_id AS groupId,r.match_data'+join+' AND l.primary_id=? ORDER BY r.id')
    .all(project,id).map(({id,groupId,match_data})=>{
      const {doi,pmid}=JSON.parse(match_data);
      return {id,groupId,doi:doi||null,pmid:pmid||null};
    });
  return {record:JSON.parse(row.payload),primaryId:row.primaryId,sources};
}
export function* exportRecords(db,project,all) {
  const sql='SELECT r.payload,l.primary_id AS primaryId'+join+(all?'':' AND l.source_id IS NULL')+' ORDER BY r.rowid';
  for (const row of db.prepare(sql).iterate(project)) {
    yield '{"record":'+row.payload+',"primaryId":'+JSON.stringify(row.primaryId)+'}\n';
  }
}

function groups(db,project) {
  const rows=db.prepare('SELECT r.match_data'+join+' AND l.source_id IS NULL AND r.match_data IS NOT NULL ORDER BY r.rowid')
    .all(project).map(r=>JSON.parse(r.match_data));
  // Consult linked sources when the chosen primary lacks an identifier. Do not edit its payload.
  const primary=new Map(rows.map(r=>[r.id,r]));
  const linked=db.prepare('SELECT l.primary_id,r.match_data'+join+' AND l.source_id IS NOT NULL ORDER BY r.id').iterate(project);
  for (const row of linked) {
    const owner=primary.get(row.primary_id), source=JSON.parse(row.match_data);
    owner.doi ||= source.doi;
    owner.pmid ||= source.pmid;
    (owner.linkedIds??=[]).push(source.id);
  }
  const current=duplicateGroups(project,rows);
  const last=db.prepare('SELECT group_id,revision,action,snapshot,primary_id FROM literature_events e WHERE project_id=? AND revision='+
    '(SELECT max(revision) FROM literature_events WHERE project_id=e.project_id AND group_id=e.group_id)').all(project);
  const revisions=new Map(last.map(e=>[e.group_id,e.revision]));
  return [
    ...last.filter(e=>e.action==='confirm').map(e=>({...JSON.parse(e.snapshot),state:'merged',revision:e.revision,primaryId:e.primary_id})),
    ...current.map(g=>({...g,state:'pending',revision:revisions.get(g.id)??0,primaryId:null}))
  ];
}
export function listGroups(db,project,{limit,offset,state}) {
  const data=groups(db,project).filter(g=>!state||g.state===state);
  return {total:data.length,items:data.slice(offset,offset+limit)};
}
export function preview(db,project,id) {
  const group=required(groups(db,project).find(g=>g.id===id));
  const members=group.ids.map(key=>{
    const {record:r,sources}=detail(db,project,key);
    const {id,title,authors,doi,pmid,year,sourceDatabase,externalId,recordHash,publicationTypes,importBatchId,tags}=r;
    return {id,title,authors,doi,pmid,year,sourceDatabase,externalId,recordHash,publicationTypes,importBatchId,tags,sources};
  });
  return {...group,members,history:history(db,project,id)};
}
export function history(db,project,id) {
  return db.prepare('SELECT revision,action,primary_id AS primaryId,reason,reviewer,created_at AS createdAt,snapshot FROM literature_events WHERE project_id=? AND group_id=? ORDER BY revision')
    .all(project,id).map(({snapshot,...e})=>({...e,group:JSON.parse(snapshot)}));
}

export function reviewGroup(db,project,id,action,input) {
  return transaction(db,()=>{
    const group=preview(db,project,id);
    const {revision,kind,ids,score}=group;
    if (revision!==input.revision || (action==='confirm')!==(group.state==='pending')) throw Error('review_changed');
    if (!ids.includes(input.primaryId)||ids.length!==input.memberIds.length||
        [...input.memberIds].sort().some((key,i)=>key!==ids[i])) throw Error('invalid_request');
    if (action==='confirm') {
      if (['IDENTIFIER_CONFLICT','RELATED_REPORT'].includes(kind)) throw Error('separate_review_required');
      if (group.members.some(r=>r.id!==input.primaryId && r.sources.length)) throw Error('primary_in_use');
    } else if (group.primaryId!==input.primaryId) throw Error('review_changed');
    const snapshot=JSON.stringify({id,kind,ids,score});
    db.prepare('INSERT INTO literature_events VALUES (?,?,?,?,?,?,?,?,?)').run(project,id,revision+1,action,
      input.primaryId,snapshot,input.reason.trim(),input.reviewer.trim(),new Date().toISOString());
    if (action==='confirm') {
      const link=db.prepare('INSERT INTO literature_links VALUES (?,?,?,?,?)');
      for (const source of ids) if (source!==input.primaryId) link.run(project,source,input.primaryId,id,revision+1);
    } else {
      db.prepare('DELETE FROM literature_links WHERE project_id=? AND group_id=?').run(project,id);
    }
    audit(db,project,null,'duplicate_'+action,{groupId:id,revision:revision+1,primaryId:input.primaryId});
    return {id,revision:revision+1,action,primaryId:input.primaryId};
  });
}
