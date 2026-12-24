@echo off
rem Navod: zdroj\zaloha-navod.md   Spustit dvojklikom alebo zdroj\zaloha.cmd
setlocal
set "NODE=%LOCALAPPDATA%\Programs\node-v24.20.0-win-x64\node.exe"
if not exist "%NODE%" echo ZALOHA NIE JE UPLNA. V pocitaci chyba Node: "%NODE%"
"%NODE%" "%~dp0zaloha.js" %*
set "KOD=%ERRORLEVEL%"
pause >nul
exit /b %KOD%
