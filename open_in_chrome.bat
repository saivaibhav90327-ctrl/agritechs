@echo off
set "FILE_PATH=%~dp0index.html"
set "CHROME_PATH=%ProgramFiles%\Google\Chrome\Application\chrome.exe"

if exist "%CHROME_PATH%" (
    start "" "%CHROME_PATH%" "%FILE_PATH%"
) else (
    echo Google Chrome not found in standard location.
    echo Opening file in default browser...
    start "" "%FILE_PATH%"
)
