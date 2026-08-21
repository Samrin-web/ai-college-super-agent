@echo off
title Launching AI College Super Agent...
echo ============================================================
echo   MITS AI College Super Agent - Launching Server
echo ============================================================
echo.
echo Starting local web server on http://localhost:8080 ...
echo.
start "" http://localhost:8080
npx -y serve -l 8080
pause
