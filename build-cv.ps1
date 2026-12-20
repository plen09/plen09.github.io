$ErrorActionPreference = 'Stop'
$sourceFile = Join-Path $PSScriptRoot 'files/cv-wang-liao.tex'
$buildDirectory = Join-Path ([System.IO.Path]::GetTempPath()) ('wang-liao-cv-' + [guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $buildDirectory | Out-Null
for ($pass = 1; $pass -le 2; $pass++) {
    & xelatex -interaction=nonstopmode -halt-on-error "-output-directory=$buildDirectory" $sourceFile
    if ($LASTEXITCODE -ne 0) { throw "XeLaTeX failed. Logs: $buildDirectory" }
}
Copy-Item -LiteralPath (Join-Path $buildDirectory 'cv-wang-liao.pdf') -Destination (Join-Path $PSScriptRoot 'files/cv-wang-liao.pdf') -Force
Write-Output 'Built files/cv-wang-liao.pdf'
