# One-Click Setup Guide

## For Team Members - Zero Configuration Needed!

### 1. Clone Repository
```bash
git clone https://github.com/ravinderi12/Chatbot.git
cd Chatbot
```

### 2. Install Dependencies
```bash
# Backend
cd backend
npm install

# Frontend  
cd ../frontend
npm install
```

### 3. Run Project (No .env file needed!)
```bash
# Terminal 1 - Backend API
cd backend
npm start

# Terminal 2 - Frontend Dashboard
cd frontend
npm run dev

# Terminal 3 - WhatsApp Bot
cd backend
npm run whatsapp
```

## ✅ What Works Out of the Box:
- ✅ Backend API server starts on port 5000
- ✅ Frontend dashboard runs on port 5173
- ✅ WhatsApp bot shows QR code for scanning
- ✅ Database auto-creates with demo data
- ✅ All features work immediately

## 🎯 Access Points:
- **Dashboard**: http://localhost:5173
- **API**: http://localhost:5000
- **WhatsApp**: Scan QR code in terminal

## 📱 WhatsApp Setup:
1. Run `npm run whatsapp` in backend folder
2. Scan QR code with your WhatsApp
3. Bot is ready to receive health queries!

## 🔧 No Configuration Required:
- .env file included with default settings
- Database auto-creates on first run
- All ports pre-configured
- CORS settings ready

**Just clone, install, and run! 🚀**