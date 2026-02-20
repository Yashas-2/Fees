
$sourceClient = "E:\Fee\Interactivelearning - Copy\InteractiveLearing\client"
$destSrc = "E:\Fee\frontend\src"

# Function to copy directory if it exists
function Copy-Dir($srcPath, $destPath) {
    if (Test-Path $srcPath) {
        if (!(Test-Path $destPath)) {
            New-Item -ItemType Directory -Force -Path $destPath | Out-Null
        }
        Write-Host "Copying $srcPath to $destPath..."
        Copy-Item -Recurse -Force -Path "$srcPath\*" -Destination $destPath
    } else {
        Write-Host "Source not found: $srcPath"
    }
}

# Components
Copy-Dir "$sourceClient\components\SEO" "$destSrc\components\SEO"
Copy-Dir "$sourceClient\components\ui\question-kit" "$destSrc\components\ui\question-kit"

# Shared Logic
Copy-Dir "$sourceClient\contexts" "$destSrc\contexts"
Copy-Dir "$sourceClient\hooks" "$destSrc\hooks"
Copy-Dir "$sourceClient\lib" "$destSrc\lib"
Copy-Dir "$sourceClient\data" "$destSrc\data"
Copy-Dir "$sourceClient\config" "$destSrc\config"

# Helper Components (found in pages but look like components)
Copy-Dir "$sourceClient\pages\AudioVoiceSettings" "$destSrc\components\AudioVoiceSettings"
Copy-Dir "$sourceClient\pages\CommonAlert" "$destSrc\components\CommonAlert"
Copy-Dir "$sourceClient\pages\CommonLoader" "$destSrc\components\CommonLoader"
Copy-Dir "$sourceClient\pages\GoogleTranslate" "$destSrc\components\GoogleTranslate"

# Files
if (Test-Path "$sourceClient\http.tsx") {
    Copy-Item "$sourceClient\http.tsx" "$destSrc\lib\http.tsx"
}
