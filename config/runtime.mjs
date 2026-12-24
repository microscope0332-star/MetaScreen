import path from 'node:path';
import {fileURLToPath} from 'node:url';
export const root=fileURLToPath(new URL('../',import.meta.url));
export function settings(env=process.env){
  const port=Number(env.METASCREEN_WORKBENCH_PORT??47832);
  if(!Number.isInteger(port)||port<0||port>65535)throw Error('invalid_port');
  return {port,host:'127.0.0.1',file:path.resolve(root,env.METASCREEN_DB??'data/metascreen.sqlite'),
    runDir:path.resolve(root,env.METASCREEN_RUN_DIR??'.private/workbench'),
    doc:env.METASCREEN_DOCX||null};
}

