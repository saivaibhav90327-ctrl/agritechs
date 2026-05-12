@echo off
set "FILE_PATH=%~dp0index.html"

echo Attempting to open %FILE_PATH% in Opera...

:: Check common paths
if exist "%LocalAppData%\Programs\Opera\launcher.exe" (
    start "" "%LocalAppData%\Programs\Opera\launcher.exe" "%FILE_PATH%"
) else if exist "C:\Program Files\Opera\launcher.exe" (
    start "" "C:\Program Files\Opera\launcher.exe" "%FILE_PATH%"
) else if exist "C:\Program Files (x86)\Opera\launcher.exe" (
    start "" "C:\Program Files (x86)\Opera\launcher.exe" "%FILE_PATH%"
) else (
    echo Opera not found in standard locations. 
    echo Trying default browser association...
    start "" "%FILE_PATH%"
)
