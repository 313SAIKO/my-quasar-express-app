@echo off
setlocal
cd /d "%~dp0" || exit /b 1
docker compose up --build --detach --wait
if errorlevel 1 (
  echo Open Docker Desktop and check the message above.
  pause
  exit /b 1
)
start "" "http://localhost:8080/"
