@echo off
pwsh -NoProfile -ExecutionPolicy RemoteSigned -File "%~dp0scripts\start.ps1" %*
exit /b %errorlevel%
