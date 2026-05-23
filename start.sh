#!/bin/bash
# PLTU Dashboard - Start Script for macOS/Linux

echo ""
echo "======================================"
echo "  PLTU Monitoring Dashboard Startup"
echo "======================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "[ERROR] Node.js is not installed"
    echo "Please install Node.js from https://nodejs.org"
    exit 1
fi

echo "[OK] Node.js detected: $(node -v)"
echo ""

# Function to start server
start_server() {
    local name=$1
    local command=$2
    echo "[INFO] Starting $name..."
    echo ""
    eval $command
}

# Get the directory where this script is located
DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
cd "$DIR"

# Start Backend
start_server "Backend Server" "cd backend && npm start" &
BACKEND_PID=$!

# Wait for backend to start
sleep 3

# Start Frontend
start_server "Frontend Server" "cd frontend && npm run dev" &
FRONTEND_PID=$!

echo ""
echo "======================================"
echo "[SUCCESS] Both servers starting..."
echo "======================================"
echo ""
echo "Frontend:  http://localhost:5173"
echo "Backend:   http://localhost:5000"
echo ""
echo "Login:"
echo "  Username: admin"
echo "  Password: admin123"
echo ""
echo "Press Ctrl+C to stop both servers"
echo ""

# Wait for both processes
wait $BACKEND_PID $FRONTEND_PID
