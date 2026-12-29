import {readFileSync,writeFileSync} from 'node:fs';

const files=['NOTICE','LICENSE.txt','licenses/MoonBit-core.txt',
  ...['react','react-dom','scheduler','lucide-react'].map(n=>'licenses/node_modules_'+n+'-LICENSE.txt')];
writeFileSync('dist/pages/NOTICE.txt',files.map(f=>f+'\n\n'+readFileSync(f,'utf8')).join('\n\n'));
