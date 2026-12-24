param([switch]$WithDeepSeek)
$ErrorActionPreference='Stop'
Push-Location (Join-Path $PSScriptRoot '..')
try {
  if ($WithDeepSeek) {
    & "$PSScriptRoot\phase_01\live.ps1" -Mode workbench
  } else { & npm.cmd start }
  if ($LASTEXITCODE) {throw 'workbench exited with an error'}
} finally {Pop-Location}

