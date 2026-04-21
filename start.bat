@echo off
chcp 65001 >nul
title Predicta Care - Hospital Management System
cls

echo ╔═══════════════════════════════════════════════════════════════╗
echo ║          Predicta Care - Smart Hospital System                ║
echo ╚═══════════════════════════════════════════════════════════════╝
echo.

REM Check if Node.js is installed
node -v >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed!
    echo Please download and install Node.js from: https://nodejs.org/
    echo.
    pause
    exit /b 1
)

echo ✅ Node.js is installed
node -v
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo 📦 Installing dependencies... This may take a few minutes.
    echo.
    call npm install
    if errorlevel 1 (
        echo ❌ Failed to install dependencies!
        pause
        exit /b 1
    )
    echo ✅ Dependencies installed successfully!
    echo.
) else (
    echo ✅ Dependencies already installed
)

REM Check if .env exists
if not exist ".env" (
    echo ⚠️  .env file not found! Creating default .env...
    (
        echo PORT=5000
        echo MONGO_URI=mongodb+srv://predictaAdmin:Jainmedha%%4055@predicta-care.4nftxwj.mongodb.net/predicta-care?retryWrites=true^&w=majority^&appName=predicta-care
        echo JWT_SECRET=predictacare_secret_key_2025
        echo NODE_ENV=development
        echo ADMIN_USERNAME=admin
        echo ADMIN_PASSWORD=admin123
    ) > .env
    echo ✅ Created .env file
    echo.
)

REM Ask user if they want to seed the database
echo 🗄️  Do you want to seed the database with initial hospitals and doctors?
echo    (Only needed for first time setup)
echo.
set /p seed="Seed database? (y/n): "
if /i "%seed%"=="y" (
    echo.
    echo 🌱 Seeding database...
    call npm run seed
    echo.
)

echo 🚀 Starting Predicta Care Server...
echo.
echo ═══════════════════════════════════════════════════════════════
echo  Server will be available at: http://localhost:5000
echo ═══════════════════════════════════════════════════════════════
echo.
echo 📱 Opening browser in 3 seconds...
echo    Press Ctrl+C to stop the server
echo.

REM Wait 3 seconds then open browser
timeout /t 3 /nobreak >nul
start http://localhost:5000

REM Start the server
npm start

echo.
echo Server stopped.
pause
