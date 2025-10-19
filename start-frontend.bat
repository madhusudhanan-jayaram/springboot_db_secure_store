@echo off
echo Starting Angular Frontend...
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo Error: Node.js is not installed or not in PATH
    echo Please install Node.js 18 or later and add it to your PATH
    pause
    exit /b 1
)

REM Check if npm is available
npm --version >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo Error: npm is not available
    echo Please install npm
    pause
    exit /b 1
)

echo Node.js and npm are available.
echo.

REM Navigate to frontend directory
cd frontend

REM Install dependencies if node_modules doesn't exist
if not exist "node_modules" (
    echo Installing Angular dependencies...
    call npm install
    if %ERRORLEVEL% NEQ 0 (
        echo Error: Failed to install dependencies
        cd ..
        pause
        exit /b 1
    )
)

echo Starting Angular development server...
echo Frontend will be available at: http://localhost:4200
echo.

call npm start

cd ..
pause