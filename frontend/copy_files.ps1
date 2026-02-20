
$sourceBase = "E:\Fee\Interactivelearning - Copy\InteractiveLearing\client\pages"
$destBase = "E:\Fee\frontend\src\pages"

$folders = @("ConnectAI", "MindMap", "superadmin-new", "exam")

foreach ($folder in $folders) {
    $src = Join-Path $sourceBase $folder
    $dest = Join-Path $destBase $folder
    Write-Host "Copying $src to $dest..."
    Copy-Item -Recurse -Force -Path $src -Destination $destBase
}
