// Reproducible source census for the production engine. Run from the repo root.
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {extname} from 'node:path';

const artifacts = new Set([
  'packages/moonbit-core/screening.generated.mjs',
  'packages/moonbit-core/triage.generated.mjs',
  'scripts/phase_01/rules.generated.mjs',
]);
const infrastructure = new Set([
  'app', 'batch-cache', 'batch-store', 'batch-worker', 'batches', 'criteria',
  'exports', 'literature', 'local', 'main', 'ne-import', 'ne-sync', 'screenings', 'workbench',
].map(name => 'apps/server/' + name + '.mjs'));
const engine = path => !infrastructure.has(path) && !/^packages\/(database|noteexpress-adapter)\//.test(path);
const paths = execFileSync('git',['ls-files','-z','--','apps/server','packages','scripts/phase_01'],
  {encoding:'utf8'}).split('\0').filter(p => /\.(mbt|[cm]?js|tsx?)$/.test(p)
    && !p.includes("/cmd/demo/") && !artifacts.has(p) && !/_(wb)?test\.mbt$|\.test\.[cm]?js$/.test(p));
const files = paths.map(path => {
  const moon = extname(path)==='.mbt';
  const result = {path, moonBytes:0, otherBytes:0, moonLines:0, otherLines:0};
  for (const line of readFileSync(path,'utf8').split(/\r?\n/)) {
    const s = line.trim();
    if (!s || s.startsWith('//') || s.startsWith('/*') || s.startsWith('* ') ||
        (moon && s.startsWith('extern "js"'))) continue;
    const ffi = moon && s.startsWith('#|');
    const lang = moon && !ffi ? 'moon' : 'other';
    const code = (ffi ? s.slice(2) : s).replace(/\s/g,'');
    result[lang+'Bytes'] += Buffer.byteLength(code);
    if (/[\p{L}\p{N}_]/u.test(code)) result[lang+'Lines']++;
  }
  return result;
});
function report(name, scope) {
  const sum = field => scope.reduce((n,row) => n+row[field],0);
  const share = unit => {
    const n=sum('moon'+unit), total=n+sum('other'+unit);
    if (!n || n===total) throw new Error('Incomplete source inventory');
    console.log(name, unit, n+'/'+total, (100*n/total).toFixed(2)+'% MoonBit');
    return n/total;
  };
  const bytes=share('Bytes'), lines=share('Lines');
  return {bytes,lines};
}
if (process.argv.includes('--files')) console.table(files);
const core=report('Screening core',files.filter(f=>engine(f.path)));
report('Backend including infrastructure',files);
if (core.bytes<0.60 || core.lines<0.60) {
  console.error('MoonBit screening core is below 60%');
  process.exitCode=1;
}
