# Quick Deploy Instructions

## For Team Members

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

### 3. Create Environment File
Create `backend/.env`:
```
PORT=5000
NODE_ENV=development
DB_PATH=./health_chatbot.db
WHATSAPP_SESSION_PATH=./whatsapp_session
CORS_ORIGIN=http://localhost:5173
```

### 4. Run Project
```bash
# Terminal 1 - Backend
cd backend
npm start

# Terminal 2 - Frontend
cd frontend
npm run dev

# Terminal 3 - WhatsApp Bot
cd backend
npm run whatsapp
```

### 5. Access
- Dashboard: http://localhost:5173
- API: http://localhost:5000

## Note
- node_modules excluded from Git (large files)
- Each team member must run `npm install`
- WhatsApp bot requires QR scan on first run