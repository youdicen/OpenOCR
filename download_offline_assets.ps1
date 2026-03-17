$ErrorActionPreference = "Stop"

$publicDir = "$PSScriptRoot\public"
if (-not (Test-Path "$publicDir\images")) { New-Item -ItemType Directory -Force -Path "$publicDir\images" | Out-Null }
if (-not (Test-Path "$publicDir\tessdata")) { New-Item -ItemType Directory -Force -Path "$publicDir\tessdata" | Out-Null }
if (-not (Test-Path "$publicDir\tesseract")) { New-Item -ItemType Directory -Force -Path "$publicDir\tesseract" | Out-Null }

Write-Host "Downloading background images..."
Invoke-WebRequest -Uri "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=2727&auto=format&fit=crop" -OutFile "$publicDir\images\hero-bg.jpg"
Invoke-WebRequest -Uri "https://images.unsplash.com/photo-1551244072-5d12893278ab?q=80&w=2832&auto=format&fit=crop" -OutFile "$publicDir\images\philosophy-bg.jpg"

Write-Host "Downloading Tesseract language data (Spanish)..."
Invoke-WebRequest -Uri "https://github.com/naptha/tessdata/raw/gh-pages/4.0.0/spa.traineddata.gz" -OutFile "$publicDir\tessdata\spa.traineddata.gz"

Write-Host "Copying Tesseract worker & core files..."
Copy-Item -Path "$PSScriptRoot\node_modules\tesseract.js\dist\worker.min.js" -Destination "$publicDir\tesseract\worker.min.js" -Force
Copy-Item -Path "$PSScriptRoot\node_modules\tesseract.js-core\tesseract-core.wasm.js" -Destination "$publicDir\tesseract\tesseract-core.wasm.js" -Force

Write-Host "Done!"
