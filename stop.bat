@echo off
title Stopping Nuvio Catalog Server
echo Finding and stopping process on port 7077...
for /f "tokens=5" %%a in ('netstat -aon ^| find ":7077" ^| find "LISTENING"') do (
    echo Stopping PID %%a...
    taskkill /F /PID %%a
)
echo Server stopped.
timeout /t 2 >nul
