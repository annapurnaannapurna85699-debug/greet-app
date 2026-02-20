@echo off
echo Starting Greeting App...
echo.
echo Choose an option:
echo 1. Open index.html directly in browser
echo 2. Start Python HTTP server (requires Python)
echo 3. Start PHP server (requires PHP)
echo.
set /p choice="Enter choice (1-3): "

if "%choice%"=="1" (
    echo Opening index.html in default browser...
    start index.html
    echo.
    echo App opened! You can also open tests.html to run tests.
    pause
) else if "%choice%"=="2" (
    echo Starting Python HTTP server on port 8000...
    echo Open http://localhost:8000 in your browser
    echo Press Ctrl+C to stop the server
    python -m http.server 8000
) else if "%choice%"=="3" (
    echo Starting PHP server on port 8000...
    echo Open http://localhost:8000 in your browser
    echo Press Ctrl+C to stop the server
    php -S localhost:8000
) else (
    echo Invalid choice. Opening index.html directly...
    start index.html
    pause
)
