@echo off
REM PLTU Dashboard - Start Script
REM This script starts both backend and frontend servers

echo.
echo ======================================
echo   PLTU Monitoring Dashboard Startup
echo ======================================
echo.

REM Check if Node.js is installed
node -v >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org
    pause
    exit /b 1
)

echo [OK] Node.js detected
echo.

REM Start Backend in new window
echo [INFO] Starting Backend Server on port 5000...
echo.
start "PLTU Backend Server" cmd /k "cd backend && npm start"

REM Wait a bit for backend to start
timeout /t 3 /nobreak

REM Start Frontend in new window
echo [INFO] Starting Frontend Development Server on port 5173...
echo.
start "PLTU Frontend Server" cmd /k "cd frontend && npm run dev"

echo.
echo ======================================
echo [SUCCESS] Both servers starting...
echo ======================================
echo.
echo Frontend:  http://localhost:5173
echo Backend:   http://localhost:5000
echo.
echo Login:
echo   Username: admin
echo   Password: admin123
echo.
echo Press any key to exit this window...
pause >nul
