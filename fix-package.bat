@echo off
setlocal enabledelayedexpansion

cd /d "%~dp0"

echo Running fix-package.js...
node fix-package.js

if !errorlevel! equ 0 (
    echo.
    echo ============================================
    echo    Package.json restored successfully!
    echo ============================================
    echo.
    echo Now you can run:
    echo   eas build --platform android --profile production
    echo.
    pause
) else (
    echo.
    echo ERROR: Failed to restore package.json
    echo.
    pause
)
