@echo off
setlocal
cd /d "%~dp0"
docker info >nul 2>&1
if errorlevel 1 (
 echo Install and start Docker Desktop, then open this launcher again.
 pause
 exit /b 1
)
set "flags=-f compose.yaml"
where nvidia-smi >nul 2>&1 && (
 echo Checking local NVIDIA acceleration...
 docker run --rm --gpus all --entrypoint nvidia-smi ollama/ollama:latest -L && set "flags=-f compose.yaml -f compose.gpu.yaml"
)
docker compose %flags% up -d
if errorlevel 1 (
 echo Startup failed. Check Docker Desktop and the download connection.
 pause
 exit /b 1
)
start "" "http://127.0.0.1:3100"
echo Press any key to stop the studio.
pause >nul
docker compose %flags% stop
