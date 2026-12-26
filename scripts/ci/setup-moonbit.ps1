# Windows x64, PowerShell 7. Use a new directory so local installations stay untouched.
param([Parameter(Mandatory)][string]$Destination)
$ErrorActionPreference = 'Stop'
$version = '1.0.0-rc1%2B3c0520448'
$base = 'https://cli.moonbitlang.com'
$homeDir = (New-Item -ItemType Directory -Path $Destination).FullName

function Install-VerifiedArchive([string]$Uri, [string]$Hash, [string]$Target) {
  $zip = Join-Path $homeDir ([IO.Path]::GetFileName($Uri))
  curl.exe --fail --silent --show-error --location --retry 3 --max-time 180 --output $zip $Uri
  if ($LASTEXITCODE) { throw "Download failed: $Uri" }
  if ((Get-FileHash -LiteralPath $zip -Algorithm SHA256).Hash -ne $Hash) {
    throw "SHA-256 mismatch: $Uri"
  }
  [IO.Compression.ZipFile]::ExtractToDirectory($zip, $Target)
}

Install-VerifiedArchive "$base/binaries/$version/moonbit-windows-x86_64.zip" `
  '6f2d0b32a2327decbcee14b39bd037c831ab055b6faf5bb9d1afe5db28fda0ab' $homeDir
Install-VerifiedArchive "$base/cores/core-$version.zip" `
  '77e1b9c73a9aba7bfa7a5c06687ba7ab2335305c8328e168bdc25d9f6237a08c' (Join-Path $homeDir 'lib')

$env:MOON_HOME = $homeDir
$env:PATH = "$(Join-Path $homeDir 'bin');$env:PATH"
Push-Location (Join-Path $homeDir 'lib/core')
try {
  moon version --all
  if ($LASTEXITCODE) { throw 'MoonBit version check failed' }
  moon bundle --warn-list -a --target js
  if ($LASTEXITCODE) { throw 'MoonBit core bundle failed' }
  moon bundle --warn-list -a --target wasm-gc
  if ($LASTEXITCODE) { throw 'Wasm core bundle failed' }
} finally {
  Pop-Location
}
