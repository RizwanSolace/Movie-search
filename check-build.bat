@echo off
cd /d C:\Users\Rizwan\Downloads\React-native

echo Checking for TypeScript errors...
npx tsc --noEmit

if !errorlevel! equ 0 (
    echo ✅ No TypeScript errors found
) else (
    echo ❌ TypeScript errors detected - see above
)

echo.
echo Checking linting...
npx eslint . --ext .ts,.tsx 2>&1 | head -50

pause
