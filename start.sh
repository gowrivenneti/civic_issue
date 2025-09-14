#!/bin/bash

echo "🏛️ Starting CivicConnect - Civic Issue Reporting App"
echo "=================================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if MongoDB is running
if ! pgrep -x "mongod" > /dev/null; then
    echo "⚠️  MongoDB is not running. Please start MongoDB first."
    echo "   On macOS: brew services start mongodb-community"
    echo "   On Ubuntu: sudo systemctl start mongod"
    echo "   Or use MongoDB Atlas for cloud database"
fi

echo "📱 Starting Frontend (React Native + Expo)..."
cd civic-app
npm install
echo "✅ Frontend dependencies installed"

echo ""
echo "🔧 Starting Backend (Node.js + Express)..."
cd ../backend
npm install
echo "✅ Backend dependencies installed"

echo ""
echo "🚀 Starting servers..."
echo ""

# Start backend in background
echo "Starting backend server on http://localhost:3000"
npm run dev &
BACKEND_PID=$!

# Wait a moment for backend to start
sleep 3

# Start frontend
echo "Starting frontend development server..."
cd ../civic-app
npm start &
FRONTEND_PID=$!

echo ""
echo "🎉 CivicConnect is starting up!"
echo ""
echo "📱 Frontend: Expo development server will open"
echo "🔧 Backend: http://localhost:3000"
echo "📊 Health Check: http://localhost:3000/api/health"
echo ""
echo "Press Ctrl+C to stop both servers"

# Function to cleanup on exit
cleanup() {
    echo ""
    echo "🛑 Stopping servers..."
    kill $BACKEND_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    echo "✅ Servers stopped"
    exit 0
}

# Trap Ctrl+C
trap cleanup SIGINT

# Wait for processes
wait
