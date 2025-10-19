@echo off
echo Starting Spring Boot Backend...
echo.

REM Check if Java is installed
java -version >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo Error: Java is not installed or not in PATH
    echo Please install Java 17 or later and add it to your PATH
    pause
    exit /b 1
)

echo Java is available.
echo.

REM Navigate to backend directory
cd backend

echo Starting Spring Boot application...
echo Backend will be available at: http://localhost:8080
echo H2 Console will be available at: http://localhost:8080/h2-console
echo.

mvnw.cmd spring-boot:run

cd ..
pause