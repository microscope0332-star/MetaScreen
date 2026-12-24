@echo off
pwsh -NoProfile -ExecutionPolicy RemoteSigned -File "%~dp0scripts\init.ps1" %*
exit /b %errorlevel%
