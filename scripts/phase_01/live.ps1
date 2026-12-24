param([Parameter(Mandatory)][ValidateSet('workbench')][string]$Mode,
  [string]$Doc,[string]$RunDir,
  [string]$ProjectRoot=(Resolve-Path (Join-Path $PSScriptRoot '../..')).Path,[string]$Ris)
$ErrorActionPreference='Stop'
$secretFile=Join-Path $ProjectRoot '.private\llm_secrets\deepseek.dpapi'
$protected=ConvertTo-SecureString ([IO.File]::ReadAllText($secretFile).Trim())
$handle=[Runtime.InteropServices.Marshal]::SecureStringToBSTR($protected)
try {
  $env:METASCREEN_DEEPSEEK_API_KEY=[Runtime.InteropServices.Marshal]::PtrToStringBSTR($handle)
  if ($Mode -eq 'workbench') { & node --env-file-if-exists=.env (Join-Path $ProjectRoot 'apps/server/main.mjs') }
  $code=$LASTEXITCODE
} finally {
  Remove-Item Env:METASCREEN_DEEPSEEK_API_KEY -ErrorAction SilentlyContinue
  [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($handle)
  $protected.Dispose()
}
exit $code

