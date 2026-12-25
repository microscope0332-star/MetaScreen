import {desktop,desktopQuota,localAdapter} from './local.mjs';
import path from 'node:path';
import {refineQuestions} from '../../packages/document-parser/refine-questions.mjs';
import {generateDraft} from '../../packages/document-parser/extraction.mjs';
import {ledger,tokenLimit,screeningModel} from '@metascreen/llm-adapter';
import {readFileSync} from 'node:fs';
import {settings} from '../../config/runtime.mjs';
import {openDatabase,createProject,listProjects} from '@metascreen/database';
import {parseSource,draft} from '@metascreen/document-parser';
import {importDocument} from '../../packages/database/criteria.mjs';
import {buildApp} from './app.mjs';

const config=desktop(settings());
const session=process.env.METASCREEN_DESKTOP_SESSION;
if(session){
  if(!/^[a-f0-9]{64}$/.test(session))throw Error('invalid_desktop_session');
  Object.defineProperty(config,'desktopSession',{value:session});
  delete process.env.METASCREEN_DESKTOP_SESSION;
}
const db=openDatabase(config.file);
let app;
async function close(){
  if(app)await app.close();
  db.close();
}
try {
  if(config.doc){
    const filename=path.basename(config.doc),bytes=readFileSync(config.doc);
    const source=await parseSource(filename,bytes);
    const name=path.parse(filename).name.slice(0,160).trim()||'研究项目';
    const existing=db.prepare('SELECT id FROM criteria_documents WHERE sha256=? AND filename=? LIMIT 1').get(source.sha256,filename);
    if(!existing){
      const project=listProjects(db).find(p=>p.name===name)??createProject(db,name);
      importDocument(db,project.id,bytes,source,draft(source));
    }
  }
  const key=process.env.METASCREEN_DEEPSEEK_API_KEY, limit=tokenLimit();
  if(session && process.env.METASCREEN_TOKEN_LIMIT === undefined)
    config.quota=desktopQuota(config.runDir,limit);
  const budget=ledger(path.join(config.runDir,'usage.json'),config.quota?.read ?? limit);
  const extract=key?(source,observe)=>generateDraft(source,{key,budget},observe):null;
  const refine=key?(source,ir)=>refineQuestions(source,ir,{key,budget}):null;
  app=buildApp({db,runtime:config,adapter:await localAdapter(config,budget,screeningModel),extract,refine,limit,usage:budget.usage,reviewUrl:null,log:!session});
  let address;
  try {address=await app.listen({port:config.port,host:config.host});}
  catch(e){
    if(!session||e.code!=='EADDRINUSE')throw e;
    address=await app.listen({port:0,host:config.host});
  }
  process.send?.({address});
  let closing=false;
  const stop=()=>{if(!closing){closing=true;close().catch(()=>{process.exitCode=1;});}};
  if(session){
    process.stdout.write(address+'\n');
    // A pipe owned by the desktop host also closes if the host crashes.
    process.stdin.once('end',stop);
    process.stdin.once('error',stop);
    process.stdin.resume();
  }
  process.once('SIGINT',stop);process.once('SIGTERM',stop);
}catch(error){
  console.error('工作台启动失败',error.code??'configuration_or_storage');
  await close();process.exitCode=1;
}

