param(
  [Parameter(Mandatory = $true)]
  [ValidateSet('Gemini', 'Groq', 'DeepSeek')]
  [string] $Provider,
  [switch] $Replace
)

$ErrorActionPreference = 'Stop'
Import-Module Microsoft.PowerShell.Security -ErrorAction Stop
$projectRoot = (Resolve-Path (Join-Path $PSScriptRoot '..\..')).Path
$secretDir = Join-Path $projectRoot '.private\llm_secrets'
$name = $Provider.ToLowerInvariant()
$secretFile = Join-Path $secretDir "$name.dpapi"

if ((Test-Path -LiteralPath $secretFile) -and -not $Replace) {
  throw "An encrypted $Provider key already exists. Use -Replace to rotate it."
}

$secret = Read-Host "Paste the $Provider API key locally (input is hidden)" -AsSecureString
if ($secret.Length -lt 8) { throw 'The key input is too short; nothing was saved.' }
if ($Provider -in @('DeepSeek', 'Groq')) {
  $pointer = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secret)
  try {
    $value = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($pointer)
    $prefix = if ($Provider -eq 'DeepSeek') { 'sk-' } else { 'gsk_' }
    if (-not $value.StartsWith($prefix)) {
      throw "The input does not look like a $Provider API key (expected $prefix prefix); nothing was saved."
    }
  } finally {
    $value = $null
    [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($pointer)
  }
}

New-Item -ItemType Directory -Path $secretDir -Force | Out-Null
$encrypted = ConvertFrom-SecureString -SecureString $secret
$tmp = Join-Path $secretDir "$name.$PID.tmp"
try {
  [IO.File]::WriteAllText($tmp, $encrypted, [Text.UTF8Encoding]::new($false))
  Move-Item -LiteralPath $tmp -Destination $secretFile -Force
} finally {
  if (Test-Path -LiteralPath $tmp) { Remove-Item -LiteralPath $tmp }
}
Write-Host "Encrypted $Provider key saved for the current Windows user at $secretFile."
