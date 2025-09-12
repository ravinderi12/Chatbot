@echo off
echo Starting Health Chatbot Backend Services...
echo.

cd backend

echo [1/2] Starting API Server...
start "API Server" cmd /k "npm start"

timeout /t 3 /nobreak > nul

echo [2/2] Starting WhatsApp Bot...
start "WhatsApp Bot" cmd /k "npm run whatsapp"

echo.
echo ✅ Backend services started!
echo 📡 API Server: http://localhost:5000
echo 📱 WhatsApp Bot: Scan QR code to connect
echo.
echo Press any key to exit...
pause > nul