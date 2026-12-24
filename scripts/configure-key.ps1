$ErrorActionPreference = 'Stop'
$directory = Join-Path $PSScriptRoot '..\.private\llm_secrets'
$file = Join-Path $directory 'deepseek.dpapi'
$replace = Test-Path -LiteralPath $file
if ($replace -and (Read-Host '已存在 DeepSeek 凭据。输入 YES 以更新') -cne 'YES') {exit}
& (Join-Path $PSScriptRoot 'phase_00\save_llm_key.ps1') -Provider DeepSeek -Replace:$replace
Write-Host '已使用 Windows DPAPI 保存。请用“启用模型.cmd”启动。'
