@echo off
echo 🚀 Starting Research Project Website for Network Access...
echo.

REM Get the local IP address
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4 Address"') do (
    for /f "tokens=1" %%b in ("%%a") do (
        set LOCAL_IP=%%b
        goto :found
    )
)
:found

echo 📡 Network Configuration:
echo    Frontend: http://%LOCAL_IP%:3000
echo    Backend:  http://%LOCAL_IP%:3001
echo    Admin:    http://%LOCAL_IP%:3000/admin
echo.

echo 🔧 Starting Backend Server...
start "Backend Server" cmd /k "cd backend && npm run dev"

echo ⏳ Waiting for backend to start...
timeout /t 5 /nobreak > nul

echo 🌐 Starting Frontend Server...
start "Frontend Server" cmd /k "npx next dev -H 0.0.0.0 -p 3000"

echo.
echo ✅ Servers starting...
echo 📱 Access your website from any device on the network!
echo 🔗 Share this URL: http://%LOCAL_IP%:3000
echo.
echo Press any key to stop both servers...
pause > nul

echo 🛑 Stopping servers...
taskkill /f /im node.exe > nul 2>&1
echo ✅ Servers stopped.
