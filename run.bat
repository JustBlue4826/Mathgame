@echo off
rem Starts the game WITH a console window, so errors stay readable.
rem For everyday play use the "Math Battlegrounds" shortcut instead.
cd /d "%~dp0"
"rpg_game\Scripts\python.exe" main.py
if errorlevel 1 pause
