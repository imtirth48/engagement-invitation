@echo off
title Tirth and Krisha Engagement Invite
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Opening download page - install the LTS version, then run this file again.
  start https://nodejs.org
  pause
  exit /b 1
)

if not exist "node_modules\.bin\vite.cmd" (
  echo Installing dependencies, this takes a minute...
  if exist node_modules rmdir /s /q node_modules
  call npm install --no-audit --no-fund
  if errorlevel 1 (
    echo.
    echo npm install failed. Check your internet connection and try again.
    pause
    exit /b 1
  )
)

set /p ADMIN_KEY=Create a private admin key to view advice at /admin: 
if "%ADMIN_KEY%"=="" (
  echo Admin key is required. Please run start.bat again and enter a private key.
  pause
  exit /b 1
)

echo Starting SQL advice server...
start "SQL advice server" cmd /k "set ADMIN_KEY=%ADMIN_KEY%&& node server.js"

echo Starting design preview (edits show live)...
start "" http://localhost:5173
call npm run dev
pause
