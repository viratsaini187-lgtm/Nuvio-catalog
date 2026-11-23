@echo off
title Disable Auto-Start on Windows Boot
set "SHORTCUT=%APPDATA%\Microsoft\Windows\Start Menu\Programs\Startup\NuvioHindiCatalog.lnk"

if exist "%SHORTCUT%" (
    del "%SHORTCUT%"
    echo [SUCCESS] Auto-start on boot has been disabled.
) else (
    echo Auto-start shortcut was not found.
)
pause
