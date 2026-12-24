import {DatabaseSync} from 'node:sqlite';
import {openSync,closeSync,writeSync,readFileSync,readdirSync,fsyncSync} from 'node:fs';
import {createHash} from 'node:crypto';

const dir=new URL('./migrations/',import.meta.url);
export const migrations=readdirSync(dir).filter(n=>/^\d{3}-.*\.sql$/.test(n)).sort().map(name=>{
  const sql=readFileSync(new URL(name,dir),'utf8');
  return {name,sql,digest:createHash('sha256').update(sql).digest('hex')};
});
export function appliedCount(db) {
  const rows=db.prepare('SELECT name,digest FROM migrations ORDER BY name').all();
  rows.forEach(({name,digest},i)=>{
    if (name!==migrations[i]?.name) throw Error('unsupported_database_version');
    if (digest!==migrations[i].digest) throw Error('migration_changed');
  });
  return rows.length;
}
function counts(db) {
  const tables=db.prepare("SELECT name FROM sqlite_schema WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name").all();
  return Object.fromEntries(tables.map(({name})=>[name,db.prepare('SELECT count(*) n FROM "'+name.replaceAll('"','""')+'"').get().n]));
}
export function check(db) {
  const result=db.prepare('PRAGMA integrity_check').all();
  if (result.length!==1 || result[0].integrity_check!=='ok' || db.prepare('PRAGMA foreign_key_check').get())
    throw Error('integrity_failed');
  const schema=appliedCount(db);
  if (!schema) throw Error('missing_migrations');
  if (schema>=5) {
    const mismatch=db.prepare(`SELECT 1 FROM screening_job_items i LEFT JOIN screening_decisions d
      ON d.job_id=i.job_id AND d.record_id=i.record_id WHERE d.id IS NOT i.decision_id LIMIT 1`).get();
    const balance=db.prepare(`SELECT 1 FROM batch_settings b WHERE calls!=(SELECT count(*) FROM model_calls WHERE job_id=b.job_id)
      OR charged!=(SELECT coalesce(sum(coalesce(input+output,reserved)),0) FROM model_calls WHERE job_id=b.job_id) LIMIT 1`).get();
    const attempts=db.prepare(`SELECT 1 FROM screening_job_items i WHERE
      i.attempts!=(SELECT count(*) FROM screening_attempts a WHERE a.item_id=i.id) OR
      (i.status='RUNNING')!=(EXISTS(SELECT 1 FROM screening_attempts a WHERE a.item_id=i.id AND a.ended IS NULL))
      LIMIT 1`).get();
    const incomplete=db.prepare(`SELECT 1 FROM screening_jobs j JOIN batch_settings b ON b.job_id=j.id
      WHERE j.status IN ('COMPLETED','COMPLETED_WITH_ERRORS') AND (
        EXISTS(SELECT 1 FROM screening_job_items WHERE job_id=j.id AND status NOT IN ('SUCCEEDED','FAILED'))
        OR (j.status='COMPLETED_WITH_ERRORS')!=EXISTS(SELECT 1 FROM screening_job_items WHERE job_id=j.id AND status='FAILED')
      ) LIMIT 1`).get();
    if (mismatch || balance || attempts || incomplete) throw Error('batch_inconsistent');
  }
  return {schema,counts:counts(db)};
}
export function withSnapshot(file,fn) {
  const db=new DatabaseSync(file,{readOnly:true});
  try {db.exec('PRAGMA busy_timeout=5000; BEGIN');return fn(db);}
  finally {db.close();}
}

// The caller holds BEGIN IMMEDIATE on a separate connection. VACUUM INTO includes committed WAL pages.
export function backupLocked(file,target) {
  const reader=new DatabaseSync(file,{readOnly:true});
  try {
    const before=check(reader);
    closeSync(openSync(target,'wx',0o600));
    reader.prepare('VACUUM INTO ?').run(target);
    const after=withSnapshot(target,check);
    if (JSON.stringify(before)!==JSON.stringify(after)) throw Error('backup_mismatch');
    return after;
  } finally {reader.close();}
}
export function backup(file,target) {
  // A missing source must never silently create a new database.
  withSnapshot(file,appliedCount);
  const lock=new DatabaseSync(file);
  try {
    lock.exec('PRAGMA busy_timeout=5000; BEGIN IMMEDIATE');
    return backupLocked(file,target);
  } finally {lock.close();}
}

const projectFilter={
  projects:'id',criteria_documents:'project_id',criteria_sources:'document_id IN (SELECT id FROM criteria_documents WHERE project_id=?)',
  criteria_versions:'document_id IN (SELECT id FROM criteria_documents WHERE project_id=?)',
  literature_imports:'project_id',literature_records:'project_id',literature_events:'project_id',literature_links:'project_id',
  screening_jobs:'project_id',batch_settings:'project_id',screening_job_items:'project_id',
  screening_attempts:'item_id IN (SELECT id FROM screening_job_items WHERE project_id=?)',
  model_calls:'job_id IN (SELECT id FROM screening_jobs WHERE project_id=?)',
  screening_decisions:'job_id IN (SELECT id FROM screening_jobs WHERE project_id=?)',
  screening_cache:'project_id',effective_decisions:'project_id',ne_links:'project_id',ne_snapshots:'project_id',ne_jobs:'project_id',ne_items:'project_id',external_sync_logs:'project_id',audit_logs:'project_id'
};
for(const table of ['human_reviews','evidence_spans','criterion_evaluations'])
  projectFilter[table]='decision_id IN (SELECT id FROM effective_decisions WHERE project_id=?)';

export function exportProject(db,project,target) {
  if (appliedCount(db)!==migrations.length) throw Error('migration_required');
  if (!db.prepare('SELECT 1 FROM projects WHERE id=?').get(project)) throw Error('not_found');
  const fd=openSync(target,'wx',0o600);
  let rows=0;
  function line(value) {
    const bytes=Buffer.from(JSON.stringify(value)+'\n');
    for(let pos=0;pos<bytes.length;)pos+=writeSync(fd,bytes,pos);
  }
  try {
    for(const [table,filter] of Object.entries(projectFilter)) {
      const sql='SELECT * FROM '+table+' WHERE '+filter+(filter.includes('?')?'':'=?');
      for(const row of db.prepare(sql).iterate(project)) {
        if (row.original instanceof Uint8Array) row.original={base64:Buffer.from(row.original).toString('base64')};
        line({table,row});rows++;
      }
    }
    line({complete:true,rows,schema:migrations.length});
    fsyncSync(fd);
    return {rows};
  } finally {closeSync(fd);}
}
