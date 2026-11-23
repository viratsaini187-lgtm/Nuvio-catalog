@echo off
title Sync Catalogs to Nuvio
cd /d "%~dp0"
echo =========================================================
echo   Synchronizing Indian Hindi Catalogs & Collections
echo   with Nuvio Desktop Configuration...
echo =========================================================
node sync_to_nuvio.js
echo.
pause
