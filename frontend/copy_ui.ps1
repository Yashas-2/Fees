
$sourceUI = "E:\Fee\Interactivelearning - Copy\InteractiveLearing\client\components\ui"
$destUI = "E:\Fee\frontend\src\components\ui"

Get-ChildItem -Path $sourceUI -Filter "*.tsx" | ForEach-Object {
    $destFile = Join-Path $destUI $_.Name
    Write-Host "Copying $($_.FullName) to $destFile..."
    Copy-Item -Path $_.FullName -Destination $destFile -Force
}

Get-ChildItem -Path $sourceUI -Filter "*.css" | ForEach-Object {
    $destFile = Join-Path $destUI $_.Name
    Write-Host "Copying $($_.FullName) to $destFile..."
    Copy-Item -Path $_.FullName -Destination $destFile -Force
}
