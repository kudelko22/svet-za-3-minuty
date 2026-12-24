@echo off
rem Navod: zdroj\zaloha-navod.md   Spustit dvojklikom alebo zdroj\obnova.cmd
setlocal
set "NODE=%LOCALAPPDATA%\Programs\node-v24.20.0-win-x64\node.exe"
if not exist "%NODE%" echo OBNOVA SA NEPODARILA. V pocitaci chyba Node: "%NODE%"
"%NODE%" "%~dp0obnova.js" %*
set "KOD=%ERRORLEVEL%"
pause >nul
exit /b %KOD%
