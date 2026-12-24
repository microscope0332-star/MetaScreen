@echo off
pwsh -NoProfile -ExecutionPolicy RemoteSigned -File "%~dp0scripts\configure-key.ps1"
pause
