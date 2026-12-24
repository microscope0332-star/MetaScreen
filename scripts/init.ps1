$ErrorActionPreference='Stop'
Set-Location (Join-Path $PSScriptRoot '..')
if ((node -p 'process.versions.node') -notmatch '^24\.(1[89]|[2-9]\d)\.'){throw 'Use Node.js >=24.18 and <25'}
npm.cmd ci --ignore-scripts --omit=dev --no-fund --no-audit
if($LASTEXITCODE){throw 'npm ci failed'}
node --input-type=module -e "import {openDatabase} from '@metascreen/database';const db=openDatabase(':memory:');db.close()"
if($LASTEXITCODE){throw 'SQLite smoke test failed'}
Write-Host '安装成功。运行启动.cmd，访问 http://127.0.0.1:47832'
