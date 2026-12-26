"""Create an offline x64 Windows release from a reviewed source checkout."""
import hashlib, json, os, shutil, struct, subprocess, tempfile, urllib.request, zipfile
from pathlib import Path as P
root=P(__file__).resolve().parents[1]
os.chdir(root)
build=root/'.private/build'
build.mkdir(exist_ok=True,parents=True)
dist=root/'dist'
dist.mkdir(exist_ok=True)
version=json.loads(P('package.json').read_bytes())['version']
def sha(data):return hashlib.sha256(data).hexdigest()
def check(p,expected):
    if sha(p.read_bytes())!=expected.lower():raise RuntimeError('Hash mismatch for '+p.name)
def fetch(file,url,expected):
    p=build/file
    if not p.exists():urllib.request.urlretrieve(url,p)
    check(p,expected)
    return p
sdk='1.0.4402.50'
wv=fetch('webview.zip',f'https://api.nuget.org/v3-flatcontainer/microsoft.web.webview2/{sdk}/microsoft.web.webview2.{sdk}.nupkg',
 'ce932a5fc2e49a050839434eec3d31f8ff0b7cb8e2ffcc79cb541b256f4b1f2b')
node=P(subprocess.check_output(['node','-p','process.execPath'],text=True).strip())
check(node,'9a4eb5f1c29c6a2e93852ead46b999e284a6a5ca8bab4d4e241d587d025a52de')
notice=fetch('Node-LICENSE.txt','https://raw.githubusercontent.com/nodejs/node/v24.18.0/LICENSE',
 '148eacf7863ef4329224a29398623077200a27194aa075569faf4a0a85566ca5')
def run(*cmd,cwd=root):subprocess.run(cmd,cwd=cwd,check=True)
def icon():
    # A stack of three document layers on a dark teal tile.
    size=64
    data=bytearray()
    for y in reversed(range(size)):
        for x in range(size):
            u,v=abs(x-31.5),abs(y-31.5)
            c=(12,91,92,255) if max(0,u-18)**2+max(0,v-18)**2<13**2 else (0,0,0,0)
            for cy,color in [(43,(64,187,169,255)),(32,(115,226,201,255)),(21,(243,255,255,255))]:
                d=u+abs(y-cy)*1.86
                if d<=23:c=color
                elif d<=29 and y>=cy:c=(12,91,92,255)
            data.extend([c[2],c[1],c[0],c[3]])
    bitmap=struct.pack('<IIIHHIIIIII',40,64,128,1,32,0,len(data),0,0,0,0)+data+bytes(512)
    (build/'icon.ico').write_bytes(struct.pack('<HHHBBBBHHII',0,1,1,64,64,0,0,1,32,len(bitmap),22)+bitmap)
icon()
if not os.environ.get('MS_REUSE_WEB'):run('npm.cmd','run','build')
# Only include production dependencies from a dedicated npm installation.
deps=build/'deps'
def install():
    deps.mkdir(exist_ok=True)
    for name in ['package.json','package-lock.json','apps/*/package.json','packages/*/package.json']:
        for p in root.glob(name):
            dest=deps/p.relative_to(root)
            dest.parent.mkdir(exist_ok=True,parents=True)
            shutil.copyfile(p,dest)
    run('npm.cmd','ci','--omit=dev','--ignore-scripts','--no-audit','--no-fund','--prefer-offline',cwd=deps)
if not os.environ.get('MS_REUSE_DEPS') or not (deps/'node_modules').exists():install()
tracked=set(subprocess.check_output(['git','ls-files','-z']).decode('utf8').split('\0'))
files={}
for pattern in ['apps/server/*.mjs','apps/web/dist/index.html','apps/web/dist/assets/*.js','apps/web/dist/assets/*.css',
 'config/runtime.mjs','packages/*/*.mjs','packages/*/*.json','packages/database/migrations/*.sql',
 'prompts/*.md','scripts/phase_01/deepseek.mjs',
 'scripts/phase_01/bibliography.mjs','scripts/phase_01/rules.generated.mjs','LICENSE.txt','NOTICE','THIRD_PARTY_NOTICES.md',
 'licenses/*.txt','docs/USER_MANUAL.md','docs/LIMITATIONS.md']:
    for p in sorted(root.glob(pattern)):
        name=p.relative_to(root).as_posix()
        if name.startswith('apps/web/dist/') or name in tracked:
            files[name]=p.read_bytes()
for directory,children,names in os.walk(deps/'node_modules'):
    parent=P(directory)
    omitted={'.bin','@metascreen','@types','test','tests','benchmark','benchmarks','.github','docs','examples','example','coverage'}
    if parent==deps/'node_modules':omitted.update({'lucide-react','react','react-dom','scheduler','csstype'})
    children[:]=[c for c in children if c not in omitted and not (parent/c).is_symlink()]
    for n in names:
        path=parent/n
        if n=='.package-lock.json' or path.is_symlink() or n.endswith(('.map','.ts','.mts','.cts','.zip','.test.js','.yml')):continue
        files[path.relative_to(deps).as_posix()]=path.read_bytes()
for p in root.glob('packages/*/package.json'):
    package=json.loads(p.read_bytes())['name']
    files['node_modules/'+package+'/package.json']=json.dumps({'name':package,'main':'../../../packages/'+p.parent.name+'/index.mjs'}).encode()
files['node.exe']=node.read_bytes()
files['licenses/Node-LICENSE.txt']=notice.read_bytes()
assemblies=['Microsoft.Web.WebView2.'+lib+'.dll' for lib in ['Core','WinForms']]
with zipfile.ZipFile(wv) as sdkzip:
    for f in assemblies:
        files[f]=sdkzip.read('lib/net462/'+f)
        (build/f).write_bytes(files[f])
    files['WebView2Loader.dll']=sdkzip.read('runtimes/win-x64/native/WebView2Loader.dll')
    for n in ['LICENSE.txt','NOTICE.txt']:files['licenses/WebView2-'+n]=sdkzip.read(n)
csc=P(os.environ['WINDIR'])/'Microsoft.NET/Framework64/v4.0.30319/csc.exe'
helper=build/'DocxReader.exe'
run(str(csc),'/nologo','/target:exe','/platform:x64','/optimize+','/codepage:65001','/out:'+str(helper),
    '/reference:System.IO.Compression.dll','/reference:System.Web.Extensions.dll',str(root/'desktop/DocxReader.cs'))
files['packages/document-parser/DocxReader.exe']=helper.read_bytes()
bundle=build/'payload.zip'
with zipfile.ZipFile(bundle,'w') as z:
    for n,b in sorted(files.items()):
        if n.startswith('/') or '..' in P(n).parts or any(c in P(n).parts for c in ('.private','.git','.env')):raise ValueError(n)
        z.writestr(zipfile.ZipInfo(n,(2026,1,1,0,0,0)),b,compress_type=zipfile.ZIP_DEFLATED,compresslevel=5)
identifier=version+'-'+sha(bundle.read_bytes())[:16]
(build/'Id.cs').write_text('internal static class Build { public const string Id="'+identifier+'"; }')
exe=dist/('MetaScreen-'+version+'-win-x64.exe')
run(str(csc),'/nologo','/target:winexe','/platform:x64','/optimize+','/codepage:65001','/out:'+str(exe),
    '/resource:'+str(bundle)+',bundle','/win32icon:'+str(build/'icon.ico'),
    *['/reference:'+r+'.dll' for r in ('System.Windows.Forms','System.Drawing','System.IO.Compression','System.IO.Compression.FileSystem','System.Security')],
    *['/reference:'+str(build/a) for a in assemblies],str(build/'Id.cs'),str(root/'desktop/Program.cs'),str(root/'desktop/Workbench.cs'))
digest=sha(exe.read_bytes())
exe.with_suffix('.exe.sha256').write_text(digest+'  '+exe.name+'\n',encoding='ascii')
print(exe,exe.stat().st_size,digest,len(files),'files',identifier)
