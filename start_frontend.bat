@echo off
echo.
echo ================================================
echo    STARTING FRONTEND SERVER
echo ================================================
echo.
echo Your frontend will be available at:
echo.
echo    http://localhost:5173
echo.
echo ================================================
echo.
cd /d "%~dp0frontend"
npm run dev
