# Exercise the same consumer against a local archive or an installed registry version.
param([switch]$Registry)
$ErrorActionPreference='Stop'
$src=Join-Path $PSScriptRoot '../packages/moonbit-core/moon'
$scratch=Join-Path ([IO.Path]::GetTempPath()) ('metascreen-engine-'+[guid]::NewGuid())
$client=New-Item -ItemType Directory -Path (Join-Path $scratch 'consumer')
$manifest = Get-Content -Raw (Join-Path $src 'moon.mod')
if ($manifest -notmatch '(?m)^version\s*=\s*"([^"]+)"') { throw 'Missing package version' }
$version = $Matches[1]
$module='microscope0332-star/metascreen'
if (!$Registry) {
  Push-Location $src
  try {
    moon package
    if($LASTEXITCODE){throw 'Packaging failed'}
    $package=Join-Path $src "_build/publish/microscope0332-star-metascreen-$version.zip"
    $library=Join-Path $scratch 'library'
    [IO.Compression.ZipFile]::ExtractToDirectory($package,$library)
    if((Get-FileHash "$library/LICENSE").Hash -ne (Get-FileHash "$PSScriptRoot/../LICENSE.txt").Hash){throw 'License mismatch'}
    'members = ["consumer", "library"]' | Set-Content -Encoding utf8 (Join-Path $scratch 'moon.work')
  } finally {Pop-Location}
}
Push-Location $client.FullName
try {
  'name = "example/consumer"' | Set-Content -Encoding utf8 moon.mod
  if($Registry){
    moon add "$module@$version"
    if($LASTEXITCODE){throw 'Registry installation failed'}
  } else {
    "import { ""$module@$version"" }" | Add-Content -Encoding utf8 moon.mod
  }
  Copy-Item "$src/cmd/demo/moon.pkg","$src/cmd/demo/main.mbt" -Destination .
  foreach($backend in 'js','wasm-gc','wasm'){
    $output=moon run . --target $backend
    if($LASTEXITCODE -or ($output -join ',') -ne 'KEEP,REVIEW_REQUIRED,EXCLUDE_SUGGESTED'){
      throw "Unexpected $backend demo result $output"
    }
    Write-Host "Passed $backend consumer with $module@$version"
  }
} finally {Pop-Location}
