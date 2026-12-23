@echo off
chcp 65001 >nul
cd /d "%~dp0"

rem Repair an incomplete node_modules folder (for example, after an interrupted npm install).
if not exist "node_modules\vite\bin\vite.js" goto install
if not exist "node_modules\tailwindcss\lib\index.js" goto install
if not exist "node_modules\react\package.json" goto install
if not exist "node_modules\react-dom\package.json" goto install
if not exist "node_modules\framer-motion\package.json" goto install
if not exist "node_modules\lucide-react\package.json" goto install
goto start

:install
echo Installing or repairing dependencies...
call npm install
if errorlevel 1 (
  echo.
  echo Dependency installation failed. Check your internet connection and Node.js/npm installation.
  pause
  exit /b 1
)

:start
echo Starting Sunshine Detailing...
call npm run dev
