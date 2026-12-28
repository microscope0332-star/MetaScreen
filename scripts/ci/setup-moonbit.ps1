# Windows x64, PowerShell 7. Use a new directory so local installations stay untouched.
param([Parameter(Mandatory)][string]$Destination)
$ErrorActionPreference = 'Stop'
$version = '1.0.0-rc3%2B59b6157b9'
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
  '185e2d51d0e8f64fbd08b78927f5f3ef10c88b7207adcb3771ecd3222edae1b2' $homeDir
Install-VerifiedArchive "$base/cores/core-$version.zip" `
  'c296c4cc51ad9f683c655687c7675af5aee628d781f499fe08b64330d9dc01ff' (Join-Path $homeDir 'lib')

$env:MOON_HOME = $homeDir
$env:PATH = "$(Join-Path $homeDir 'bin');$env:PATH"
Push-Location (Join-Path $homeDir 'lib/core')
try {
  moon version --all
  if ($LASTEXITCODE) { throw 'MoonBit version check failed' }
  if ((moonc -v) -notlike 'v1.0.0-rc3+59b6157b9 *') { throw 'Unexpected moonc build' }
  moon bundle --warn-list -a --target js
  if ($LASTEXITCODE) { throw 'MoonBit core bundle failed' }
  moon bundle --warn-list -a --target wasm-gc
  if ($LASTEXITCODE) { throw 'Wasm GC core bundle failed' }
  moon bundle --warn-list -a --target wasm
  if ($LASTEXITCODE) { throw 'Wasm core bundle failed' }
} finally {
  Pop-Location
}
