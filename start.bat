@echo off
title Samleng AI - Text to Speech Studio
cd /d "%~dp0"

if not exist ".venv\Scripts\python.exe" (
    echo [Setup] Creating virtual environment and installing dependencies...
    python -m venv .venv
    .venv\Scripts\pip.exe install -r requirements.txt
)

echo.
echo Starting Samleng AI...
echo Press Ctrl+C to stop the server.
echo.
.venv\Scripts\python.exe server.py
pause
