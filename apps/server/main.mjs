import {desktop,localAdapter} from './local.mjs';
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
  const budget=ledger(path.join(config.runDir,'usage.json'),limit);
  const extract=key?(source,observe)=>generateDraft(source,{key,budget},observe):null;
  const refine=key?(source,ir)=>refineQuestions(source,ir,{key,budget}):null;
  app=buildApp({db,runtime:config,adapter:await localAdapter(config,budget,screeningModel),extract,refine,limit,reviewUrl:null,log:true});
  const address=await app.listen({port:config.port,host:config.host});
  process.send?.({address});
  let closing=false;
  const stop=()=>{if(!closing){closing=true;close().catch(()=>{process.exitCode=1;});}};
  process.once('SIGINT',stop);process.once('SIGTERM',stop);
}catch(error){
  console.error('工作台启动失败',error.code??'configuration_or_storage');
  await close();process.exitCode=1;
}

