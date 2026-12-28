$ErrorActionPreference='Stop'
$root=Split-Path -Parent $PSScriptRoot
function Build-MetaScreenModule($dir,$module,$output) {
  Push-Location (Join-Path $root $dir)
  try {
    Write-Host "Checking $dir"
    & moon fmt --check
    if ($LASTEXITCODE) { throw "MoonBit formatting failed in $dir" }
    & moon check --target js --deny-warn
    if ($LASTEXITCODE) { throw "MoonBit check failed in $dir" }
    & moon test --target js
    if ($LASTEXITCODE) { throw 'MoonBit tests failed' }
    & moon test --target js --release
    if ($LASTEXITCODE) { throw "MoonBit release tests failed in $dir" }
    & moon build --target js
    if ($LASTEXITCODE) { throw 'MoonBit compilation failed' }
    Copy-Item -LiteralPath "_build/js/debug/build/$module.js" -Destination (Join-Path $root $output)
  } finally { Pop-Location }
}
Build-MetaScreenModule 'scripts/phase_01/moon' 'phase01' 'scripts/phase_01/rules.generated.mjs'
Build-MetaScreenModule 'packages/moonbit-core/moon' 'metascreen' 'packages/moonbit-core/screening.generated.mjs'
Build-MetaScreenModule 'packages/moonbit-core/triage' 'triage' 'packages/moonbit-core/triage.generated.mjs'
