@echo off
setlocal enabledelayedexpansion

cd /d "%~dp0"

echo Restoring package.json (this bypasses Node.js config checks)...
echo.

REM Run the standalone script with the current directory
node fix-package-standalone.js "%cd%"

if !errorlevel! equ 0 (
    echo.
    echo ============================================
    echo    Package.json fixed successfully!
    echo ============================================
    echo.
    echo Now you can run:
    echo   npm install
    echo   eas build --platform android --profile production
    echo.
    pause
) else (
    echo.
    echo ERROR: Failed to fix package.json
    echo.
    pause
)
