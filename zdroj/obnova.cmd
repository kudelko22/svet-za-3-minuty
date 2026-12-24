@echo off
rem Navod: zdroj\zaloha-navod.md   Spustit dvojklikom alebo zdroj\obnova.cmd
setlocal
"%LOCALAPPDATA%\Programs\node-v24.20.0-win-x64\node.exe" "%~dp0obnova.js" %*
set "KOD=%ERRORLEVEL%"
echo.
pause
exit /b %KOD%
