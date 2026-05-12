@echo off
TITLE Smart Farmer Server
cd /d "%~dp0"
echo Starting Smart Farmer Server...
node server/server.js
pause
