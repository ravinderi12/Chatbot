# SIH Health Chatbot - Public Health Monitoring System

## 🏥 Project Overview
WhatsApp-based multilingual health chatbot with admin dashboard for public health monitoring in Odisha, India.

## ✨ Features
- **WhatsApp Bot**: Multi-language support (Odia, Hindi, English)
- **Admin Dashboard**: Real-time health alerts and analytics
- **Disease Monitoring**: Track outbreaks and health trends
- **User Management**: Monitor chatbot usage and queries
- **Data Analytics**: Health statistics and reporting

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation
```bash
# Clone repository
git clone https://github.com/yourusername/sih-health-chatbot.git
cd sih-health-chatbot

# Backend setup
cd backend
npm install

# Frontend setup
cd ../frontend
npm install
```

### Environment Setup
Create `backend/.env`:
```env
PORT=5000
NODE_ENV=development
DB_PATH=./health_chatbot.db
WHATSAPP_SESSION_PATH=./whatsapp_session
CORS_ORIGIN=http://localhost:5173
```

### Run Application
```bash
# Terminal 1 - Backend API
cd backend
npm start

# Terminal 2 - Frontend Dashboard
cd frontend
npm run dev

# Terminal 3 - WhatsApp Bot (optional)
cd backend
npm run whatsapp
```

## 📱 Access Points
- **Dashboard**: http://localhost:5173
- **API**: http://localhost:5000
- **WhatsApp Bot**: Scan QR code when prompted

## 🏗️ Project Structure
```
sih/
├── backend/
│   ├── app.js          # WhatsApp bot entry
│   ├── server.js       # Express API server
│   ├── whatsapp.js     # Bot logic & NLP
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── pages/      # Dashboard pages
│   │   ├── components/ # UI components
│   │   └── services/   # API integration
│   └── package.json
└── docs/               # Documentation
```

## 🛠️ Tech Stack
- **Backend**: Node.js, Express, SQLite, WhatsApp-Web.js
- **Frontend**: React, Vite, TailwindCSS, Lucide Icons
- **Database**: SQLite with demo data
- **Deployment**: Ready for cloud deployment

## 📊 Dashboard Features
- **Analytics**: Query trends and accuracy metrics
- **Alerts**: Disease outbreak monitoring
- **Users**: Active user tracking
- **Settings**: System configuration

## 🤖 WhatsApp Bot Capabilities
- Multi-language health queries
- Disease information (Dengue, Malaria, etc.)
- Vaccination schedules
- Emergency contact numbers
- Symptom checking

## 🔧 Development

### Available Scripts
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

### API Endpoints
- `GET /api/alerts` - Health alerts
- `GET /api/users` - User data
- `GET /api/analytics` - Analytics data
- `GET /api/dashboard/stats` - Dashboard statistics

## 🚨 Security Notes
- Package vulnerabilities fixed
- Authentication recommended for production
- Input validation implemented
- Error handling enhanced

## 📝 Contributing
1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License
This project is licensed under the MIT License.

## 👥 Team
- **Frontend Development**: React Dashboard
- **Backend Development**: Node.js API & WhatsApp Integration
- **Database Management**: SQLite Operations
- **Testing & QA**: System Testing

## 🆘 Support
For support and queries, please open an issue or contact the development team.

---
**Built for Smart India Hackathon 2024** 🇮🇳