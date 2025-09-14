@echo off
echo 🏛️ Starting CivicConnect - Civic Issue Reporting App
echo ==================================================

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed. Please install Node.js first.
    pause
    exit /b 1
)

echo 📱 Installing Frontend Dependencies...
cd civic-app
call npm install
if errorlevel 1 (
    echo ❌ Failed to install frontend dependencies
    pause
    exit /b 1
)
echo ✅ Frontend dependencies installed

echo.
echo 🔧 Installing Backend Dependencies...
cd ..\backend
call npm install
if errorlevel 1 (
    echo ❌ Failed to install backend dependencies
    pause
    exit /b 1
)
echo ✅ Backend dependencies installed

echo.
echo 🚀 Starting servers...
echo.

REM Start backend in new window
echo Starting backend server on http://localhost:3000
start "Backend Server" cmd /k "npm run dev"

REM Wait a moment for backend to start
timeout /t 3 /nobreak >nul

REM Start frontend in new window
echo Starting frontend development server...
cd ..\civic-app
start "Frontend Server" cmd /k "npm start"

echo.
echo 🎉 CivicConnect is starting up!
echo.
echo 📱 Frontend: Expo development server will open
echo 🔧 Backend: http://localhost:3000
echo 📊 Health Check: http://localhost:3000/api/health
echo.
echo Both servers are running in separate windows.
echo Close the windows to stop the servers.
echo.
pause
