@echo off
cd /d "%~dp0"
node "deploy-blog.js"
if errorlevel 1 goto failed
pause
exit /b 0

:failed
echo.
echo Deploy failed. Read the messages above.
pause
exit /b 1
