#!/bin/bash
# start.sh — Starts both backend and frontend in background
# Usage: bash start.sh
# Stop with: bash stop.sh

cd "$(dirname "$0")"

echo ""
echo "🇪🇹  Starting Ye-Hisab Bét v2..."
echo ""

# Start backend
cd backend
npm run dev &
BACKEND_PID=$!
echo "Backend PID: $BACKEND_PID"

# Wait for backend to be ready
sleep 3

# Start frontend
cd ../frontend
npm run dev &
FRONTEND_PID=$!
echo "Frontend PID: $FRONTEND_PID"

# Save PIDs for stop script
echo "$BACKEND_PID" > ../.backend.pid
echo "$FRONTEND_PID" > ../.frontend.pid

echo ""
echo "============================================"
echo "  Backend  → http://localhost:3001"
echo "  Frontend → http://localhost:5173"
echo "  Open:      http://localhost:5173"
echo ""
echo "  To stop: bash stop.sh"
echo "============================================"
echo ""

# Keep running
wait $BACKEND_PID $FRONTEND_PID
