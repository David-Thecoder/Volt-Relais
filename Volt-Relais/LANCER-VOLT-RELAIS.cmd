@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
 echo Installez Node.js 24 LTS pour utiliser ce projet.
 pause
 exit /b 1
)
if not exist "node_modules\astro\package.json" (
 call npm ci --no-audit --no-fund
 if errorlevel 1 goto problem
)
call npm run check
if errorlevel 1 goto problem
call npm run build
if errorlevel 1 goto problem
node local.mjs
if errorlevel 1 goto problem
exit /b 0
:problem
echo Le lancement local a rencontre une erreur. Consulter les lignes ci-dessus.
pause
exit /b 1
