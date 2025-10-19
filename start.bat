@echo off
echo Starting Secure Data Store Application (Restructured)...
echo.

REM Check if Java is installed
java -version >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo Error: Java is not installed or not in PATH
    echo Please install Java 17 or later and add it to your PATH
    pause
    exit /b 1
)

echo Java is available. Starting Spring Boot application...
echo.

REM Start Spring Boot from backend directory
cd backend
start "Spring Boot Backend" cmd /c "mvnw.cmd spring-boot:run"
cd ..

echo Backend starting... Waiting 30 seconds before starting frontend...
timeout /t 30 /nobreak

echo.
echo Starting Angular frontend...
cd frontend

REM Check if Node.js is installed
node --version >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo Error: Node.js is not installed or not in PATH
    echo Please install Node.js 18 or later and add it to your PATH
    cd ..
    pause
    exit /b 1
)

REM Check if npm is available
npm --version >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo Error: npm is not available
    echo Please install npm
    cd ..
    pause
    exit /b 1
)

echo Node.js and npm are available.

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
call npm start

cd ..
echo.
echo Application stopped.
pause