# Run Both Backend and Frontend
# This script starts both servers in separate PowerShell windows

# Start Backend (with virtual environment)
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'e:\Fee'; .\env\Scripts\Activate.ps1; python manage.py runserver"

# Start Frontend  
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'e:\Fee\frontend'; npm run dev"

Write-Host "✅ Both servers are starting in separate windows!" -ForegroundColor Green
Write-Host "Backend: http://127.0.0.1:8000/" -ForegroundColor Cyan
Write-Host "Frontend: http://localhost:5173/" -ForegroundColor Cyan
