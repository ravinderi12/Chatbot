# GitHub Setup Guide

## 1. Create GitHub Repository
```bash
# Go to GitHub.com and create new repository
# Name: sih-health-chatbot
# Description: WhatsApp Health Chatbot for Public Health Monitoring
# Public/Private: Choose as needed
```

## 2. Initialize Git in Project
```bash
cd sih
git init
git add .
git commit -m "Initial commit: SIH Health Chatbot Project"
```

## 3. Connect to GitHub
```bash
# Replace with your GitHub repository URL
git remote add origin https://github.com/yourusername/sih-health-chatbot.git
git branch -M main
git push -u origin main
```

## 4. Team Collaboration Setup

### Add Team Members
1. Go to repository Settings → Manage access
2. Click "Invite a collaborator"
3. Add team members by username/email

### Branch Protection (Optional)
1. Settings → Branches
2. Add rule for `main` branch
3. Enable "Require pull request reviews"

## 5. Project Structure for Team
```
Repository Structure:
├── backend/           # Backend team
├── frontend/          # Frontend team  
├── docs/             # Documentation
├── README.md         # Project overview
├── .gitignore        # Git ignore rules
└── TEAM_SETUP_GUIDE.md
```

## 6. Development Workflow
```bash
# Each team member:
git clone https://github.com/yourusername/sih-health-chatbot.git
cd sih-health-chatbot

# Create feature branch
git checkout -b feature/your-feature-name

# Make changes, then:
git add .
git commit -m "Add: your feature description"
git push origin feature/your-feature-name

# Create Pull Request on GitHub
```

## 7. Environment Setup for Team
Each team member needs to:
1. Install Node.js 16+
2. Create `backend/.env` file (don't commit this)
3. Run `npm install` in both backend and frontend
4. Follow TEAM_SETUP_GUIDE.md

## 8. Repository Settings
- **Issues**: Enable for bug tracking
- **Projects**: Create project board for task management
- **Wiki**: Enable for detailed documentation
- **Releases**: Use for version management

## 9. Sharing with Team
Send team members:
1. Repository URL
2. This setup guide
3. Their role assignments
4. Access to .env file contents (securely)

## 10. Important Files Created
- ✅ README.md - Project documentation
- ✅ .gitignore - Ignore sensitive files
- ✅ TEAM_SETUP_GUIDE.md - Setup instructions
- ✅ ERRORS_FIXED.md - Bug fixes documentation
- ✅ DEPLOYMENT_GUIDE.md - Production deployment

Your project is now ready for GitHub! 🚀