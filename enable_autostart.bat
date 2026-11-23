@echo off
title Enable Auto-Start on Windows Boot
cd /d "%~dp0"

set "TARGET=%~dp0start_background.vbs"
set "SHORTCUT=%APPDATA%\Microsoft\Windows\Start Menu\Programs\Startup\NuvioHindiCatalog.lnk"

echo Creating Windows Startup shortcut...
powershell -Command "$ws = New-Object -ComObject WScript.Shell; $s = $ws.CreateShortcut('%SHORTCUT%'); $s.TargetPath = '%TARGET%'; $s.WorkingDirectory = '%~dp0'; $s.Description = 'Nuvio Hindi Catalog Background Server'; $s.Save()"

if exist "%SHORTCUT%" (
    echo.
    echo ========================================================
    echo  [SUCCESS] Nuvio Hindi Catalog will now start automatically
    echo  in the background every time Windows turns on!
    echo ========================================================
) else (
    echo [ERROR] Failed to create startup shortcut.
)
echo.
pause
