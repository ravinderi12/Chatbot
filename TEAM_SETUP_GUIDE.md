# SIH Health Chatbot - Team Setup Guide

## Project Overview
WhatsApp-based health chatbot system with admin dashboard for public health monitoring in Odisha.

## Quick Setup

### Prerequisites
- Node.js 16+
- Git

### 1. Clone & Install
```bash
git clone <your-repo-url>
cd sih

# Backend setup
cd backend
npm install

# Frontend setup  
cd ../frontend
npm install
```

### 2. Environment Setup
Create `backend/.env`:
```
PORT=5000
NODE_ENV=development
DB_PATH=./health_chatbot.db
WHATSAPP_SESSION_PATH=./whatsapp_session
CORS_ORIGIN=http://localhost:5173
```

### 3. Run Project
```bash
# Terminal 1 - Backend
cd backend
npm start

# Terminal 2 - Frontend
cd frontend
npm run dev

# Terminal 3 - WhatsApp Bot (optional)
cd backend
npm run whatsapp
```

## Access URLs
- **Frontend Dashboard**: http://localhost:5173
- **Backend API**: http://localhost:5000
- **Landing Page**: http://localhost:5173/

## Project Structure
```
sih/
├── backend/
│   ├── app.js          # WhatsApp bot entry
│   ├── server.js       # API server
│   ├── whatsapp.js     # Bot logic
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── pages/      # Dashboard pages
│   │   ├── components/ # Reusable components
│   │   └── services/   # API calls
│   └── package.json
└── README.md
```

## Features
- **WhatsApp Bot**: Multi-language health queries (Odia, Hindi, English)
- **Admin Dashboard**: Alerts, Analytics, User Management
- **Real-time Data**: Health statistics and outbreak monitoring

## Team Roles
- **Frontend**: React dashboard development
- **Backend**: Node.js API and WhatsApp integration
- **Database**: SQLite data management
- **Testing**: QA and user testing

## Development Commands
```bash
# Backend
npm start          # Start API server
npm run whatsapp   # Start WhatsApp bot
npm run dev        # Development mode

# Frontend
npm run dev        # Development server
npm run build      # Production build
npm run preview    # Preview build
```

## Important Notes
- WhatsApp bot requires QR code scan on first run
- Database auto-creates with demo data
- All errors have been fixed and documented
- Security vulnerabilities identified (see ERRORS_FIXED.md)

## Next Steps
1. Set up Git repository
2. Assign team members to components
3. Test WhatsApp integration
4. Deploy to staging environment