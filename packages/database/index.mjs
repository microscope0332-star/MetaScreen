import {DatabaseSync} from 'node:sqlite';
import {mkdirSync} from 'node:fs';
import {dirname} from 'node:path';
import {randomUUID} from 'node:crypto';
import {migrations,appliedCount,backupLocked} from './maintenance.mjs';
import {validate} from '../shared-schema/index.mjs';

export function transaction(db, work) {
  db.exec('BEGIN IMMEDIATE');
  try {
    const result=work();
    db.exec('COMMIT');
    return result;
  } catch (error) {
    if(db.isTransaction)db.exec('ROLLBACK');
    throw error;
  }
}

export function openDatabase(file) {
  if(file !== ':memory:') mkdirSync(dirname(file),{recursive:true});
  const db=new DatabaseSync(file);
  try {
    db.exec('PRAGMA busy_timeout=5000; PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL; PRAGMA synchronous=FULL');
    transaction(db,()=>{
      db.exec('CREATE TABLE IF NOT EXISTS migrations (name TEXT PRIMARY KEY, digest TEXT NOT NULL) STRICT');
      const count=appliedCount(db);
      if(count && count<migrations.length && file!==':memory:')
        backupLocked(file,file+'.before-'+migrations[count].name.slice(0,3)+'-'+randomUUID()+'.sqlite');
      for(const {name,sql,digest} of migrations.slice(count)){
        db.exec(sql);
        db.prepare('INSERT INTO migrations VALUES (?,?)').run(name,digest);
      }
    });
    return db;
  } catch(e){db.close();throw e;}
}

export function createProject(db,name) {
  const project={schemaVersion:1,id:randomUUID(),name:name.trim(),createdAt:new Date().toISOString()};
  if(!validate('Project',project)) throw Error('invalid_project');
  db.prepare('INSERT INTO projects(id,name,created_at) VALUES (?,?,?)').run(project.id,project.name,project.createdAt);
  return project;
}
export function listProjects(db) {
  return db.prepare('SELECT 1 AS schemaVersion,id,name,created_at AS createdAt FROM projects ORDER BY created_at DESC,id').all();
}

export function renameProject(db,id,name,previousName) {
  const trimmed=name.trim();
  if(!trimmed)throw Error('invalid_project');
  return transaction(db,()=>{
    const current=db.prepare('SELECT name FROM projects WHERE id=?').get(id);
    if(!current)return null;
    if(current.name!==previousName&&current.name!==trimmed)throw Error('project_changed');
    return db.prepare('UPDATE projects SET name=? WHERE id=? RETURNING 1 AS schemaVersion,id,name,created_at AS createdAt').get(trimmed,id);
  });
}

export function reviewStorage(db){
  return {
    latest(dataset){
      const row=db.prepare('SELECT revision,state FROM review_revisions WHERE dataset=? ORDER BY revision DESC LIMIT 1').get(dataset);
      return row ? {revision:row.revision,state:JSON.parse(row.state)} : {revision:0,state:null};
    },
    save(dataset,revision,state,ruleVersion){
      return transaction(db,()=>{
        const last=db.prepare('SELECT MAX(revision) AS n FROM review_revisions WHERE dataset=?').get(dataset).n??0;
        if(last!==revision)throw Error('session_changed');
        db.prepare('INSERT INTO review_revisions VALUES (?,?,?,?)').run(dataset,last+1,ruleVersion,JSON.stringify(state));
        return last+1;
      });
    }
  };
}

