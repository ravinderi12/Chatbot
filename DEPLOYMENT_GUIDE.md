# Deployment Guide

## Local Development
```bash
# Start all services
cd backend && npm start &
cd frontend && npm run dev &
cd backend && npm run whatsapp
```

## Production Deployment

### Backend (Node.js)
```bash
cd backend
npm install --production
npm start
```

### Frontend (Static Build)
```bash
cd frontend
npm run build
# Deploy dist/ folder to web server
```

### Environment Variables
```
PORT=5000
NODE_ENV=production
DB_PATH=/var/lib/sih/health_chatbot.db
CORS_ORIGIN=https://yourdomain.com
```

## Database Backup
```bash
# Backup SQLite database
cp backend/health_chatbot.db backup/health_chatbot_$(date +%Y%m%d).db
```

## Monitoring
- API health: `GET /api/dashboard/stats`
- WhatsApp status: Check console logs
- Database size: Monitor SQLite file growth