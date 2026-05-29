@echo off
setlocal enabledelayedexpansion

REM This script fixes the corrupted package.json by creating it directly without Node.js

echo Fixing corrupted package.json...
echo.

REM Delete the corrupted package.json
if exist package.json (
    ren package.json package.json.corrupted
    echo Backed up corrupted file
)

REM Create the valid package.json using pure batch
(
echo {
echo   "name": "react-native",
echo   "main": "expo-router/entry",
echo   "version": "1.0.0",
echo   "scripts": {
echo     "start": "expo start",
echo     "reset-project": "node ./scripts/reset-project.js",
echo     "android": "expo start --android",
echo     "ios": "expo start --ios",
echo     "web": "expo start --web",
echo     "lint": "expo lint"
echo   },
echo   "dependencies": {
echo     "@expo/vector-icons": "^15.0.3",
echo     "@react-navigation/bottom-tabs": "^7.4.0",
echo     "@react-navigation/elements": "^2.6.3",
echo     "@react-navigation/native": "^7.1.8",
echo     "expo": "~54.0.33",
echo     "expo-constants": "~18.0.13",
echo     "expo-font": "~14.0.11",
echo     "expo-haptics": "~15.0.8",
echo     "expo-image": "~3.0.11",
echo     "expo-linking": "~8.0.11",
echo     "expo-router": "~6.0.23",
echo     "expo-splash-screen": "~31.0.13",
echo     "expo-status-bar": "~3.0.9",
echo     "expo-symbols": "~1.0.8",
echo     "expo-system-ui": "~6.0.9",
echo     "expo-web-browser": "~15.0.10",
echo     "nativewind": "^4.2.4",
echo     "react": "19.1.0",
echo     "react-dom": "19.1.0",
echo     "react-native": "0.81.5",
echo     "react-native-appwrite": "^0.31.0",
echo     "react-native-gesture-handler": "~2.28.0",
echo     "react-native-reanimated": "~4.1.1",
echo     "react-native-safe-area-context": "~5.6.0",
echo     "react-native-screens": "~4.16.0",
echo     "react-native-web": "~0.21.0",
echo     "react-native-worklets": "0.5.1"
echo   },
echo   "devDependencies": {
echo     "@types/react": "~19.1.0",
echo     "babel-preset-expo": "~54.0.10",
echo     "eslint": "^9.25.0",
echo     "eslint-config-expo": "~10.0.0",
echo     "prettier-plugin-tailwindcss": "^0.5.11",
echo     "tailwindcss": "^3.4.19",
echo     "typescript": "~5.9.2"
echo   },
echo   "private": true
echo }
) > package.json

echo.
echo ============================================
echo    Package.json fixed successfully!
echo ============================================
echo.
echo Next steps:
echo   1. Run: npm install
echo   2. Run: eas build --platform android --profile production
echo.
pause
