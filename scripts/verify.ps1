Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

Write-Host "Running API unit & route tests..." -ForegroundColor Cyan
npm test --workspace=apps/api

Write-Host "Running Web production bundle check..." -ForegroundColor Cyan
npm run build --workspace=apps/web

Write-Host "All verification checks passed." -ForegroundColor Green