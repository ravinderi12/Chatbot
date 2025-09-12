const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize SQLite Database
const db = new sqlite3.Database('./health_chatbot.db');

// Create tables
db.serialize(() => {
  // Alerts table
  db.run(`CREATE TABLE IF NOT EXISTS alerts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    disease TEXT NOT NULL,
    location TEXT NOT NULL,
    date TEXT NOT NULL,
    severity TEXT NOT NULL,
    status TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Users table
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    phone TEXT UNIQUE,
    location TEXT NOT NULL,
    language TEXT NOT NULL,
    last_active TEXT NOT NULL,
    queries INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Queries table
  db.run(`CREATE TABLE IF NOT EXISTS queries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    query_text TEXT NOT NULL,
    response_text TEXT,
    accuracy_score REAL,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id)
  )`);

  // Insert demo data
  insertDemoData();
});

function insertDemoData() {
  // Demo alerts
  const alerts = [
    ['Dengue Fever', 'Bhubaneswar, Odisha', '2024-01-15', 'High', 'Active'],
    ['Malaria', 'Cuttack, Odisha', '2024-01-12', 'Medium', 'Active'],
    ['Chikungunya', 'Puri, Odisha', '2024-01-10', 'Low', 'Resolved'],
    ['Typhoid', 'Berhampur, Odisha', '2024-01-08', 'Medium', 'Active'],
    ['Japanese Encephalitis', 'Sambalpur, Odisha', '2024-01-05', 'High', 'Active']
  ];

  alerts.forEach(alert => {
    db.run('INSERT OR IGNORE INTO alerts (disease, location, date, severity, status) VALUES (?, ?, ?, ?, ?)', alert);
  });

  // Demo users
  const users = [
    ['Rajesh Panda', '+91-9876543210', 'Bhubaneswar, Odisha', 'Odia', '2024-01-15', 18],
    ['Sunita Mohanty', '+91-9876543211', 'Cuttack, Odisha', 'Odia', '2024-01-14', 12],
    ['Prakash Sahoo', '+91-9876543212', 'Puri, Odisha', 'Hindi', '2024-01-13', 25],
    ['Mamata Das', '+91-9876543213', 'Berhampur, Odisha', 'Odia', '2024-01-12', 9],
    ['Biswajit Nayak', '+91-9876543214', 'Sambalpur, Odisha', 'English', '2024-01-11', 16]
  ];

  users.forEach(user => {
    db.run('INSERT OR IGNORE INTO users (name, phone, location, language, last_active, queries) VALUES (?, ?, ?, ?, ?, ?)', user);
  });
}

// API Routes

// Get all alerts
app.get('/api/alerts', (req, res) => {
  db.all('SELECT * FROM alerts ORDER BY created_at DESC', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Add new alert
app.post('/api/alerts', (req, res) => {
  const { disease, location, date, severity } = req.body;
  db.run('INSERT INTO alerts (disease, location, date, severity, status) VALUES (?, ?, ?, ?, ?)',
    [disease, location, date, severity, 'Active'], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID, message: 'Alert created successfully' });
  });
});

// Get all users
app.get('/api/users', (req, res) => {
  db.all('SELECT * FROM users ORDER BY last_active DESC', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Get analytics data
app.get('/api/analytics', (req, res) => {
  const analytics = {
    queriesOverTime: [
      { month: 'Aug', queries: 800 },
      { month: 'Sep', queries: 1400 },
      { month: 'Oct', queries: 2100 },
      { month: 'Nov', queries: 2800 },
      { month: 'Dec', queries: 3200 },
      { month: 'Jan', queries: 3600 }
    ],
    accuracyData: [
      { name: 'Current', value: 85 },
      { name: 'SIH Target', value: 80 }
    ],
    awarenessGrowth: 22,
    totalQueries: 12450,
    activeUsers: 2340,
    accuracyRate: 85
  };
  res.json(analytics);
});

// Dashboard stats
app.get('/api/dashboard/stats', (req, res) => {
  db.get('SELECT COUNT(*) as activeAlerts FROM alerts WHERE status = "Active"', (err, alertCount) => {
    if (err) return res.status(500).json({ error: err.message });
    
    db.get('SELECT COUNT(*) as totalUsers FROM users', (err, userCount) => {
      if (err) return res.status(500).json({ error: err.message });
      
      const stats = {
        totalQueries: 12450,
        activeAlerts: alertCount.activeAlerts,
        accuracyRate: 85,
        activeUsers: userCount.totalUsers
      };
      res.json(stats);
    });
  });
});

// WhatsApp webhook for receiving messages
app.post('/api/whatsapp/webhook', (req, res) => {
  const { message, from } = req.body;
  
  // Process health query
  const response = processHealthQuery(message);
  
  // Store query in database
  db.run('INSERT INTO queries (query_text, response_text, accuracy_score) VALUES (?, ?, ?)',
    [message, response.text, response.accuracy], (err) => {
    if (err) console.error('Database error:', err);
  });
  
  res.json({ response: response.text });
});

// Process health queries (simple NLP simulation)
function processHealthQuery(query) {
  const lowerQuery = query.toLowerCase();
  
  if (lowerQuery.includes('fever') || lowerQuery.includes('ଜ୍ୱର')) {
    return {
      text: 'Fever can be a symptom of various conditions. Please monitor your temperature and consult a healthcare provider if it persists above 100°F for more than 2 days. Stay hydrated and rest.',
      accuracy: 0.85
    };
  }
  
  if (lowerQuery.includes('vaccination') || lowerQuery.includes('vaccine') || lowerQuery.includes('ଟିକା')) {
    return {
      text: 'Vaccination schedules: Children should receive vaccines as per the national immunization schedule. Adults should get annual flu shots and COVID-19 boosters as recommended.',
      accuracy: 0.90
    };
  }
  
  if (lowerQuery.includes('dengue') || lowerQuery.includes('ଡେଙ୍ଗୁ')) {
    return {
      text: 'Dengue prevention: Remove stagnant water, use mosquito nets, wear full-sleeve clothes. Symptoms include high fever, headache, muscle pain. Seek immediate medical attention if symptoms appear.',
      accuracy: 0.88
    };
  }
  
  if (lowerQuery.includes('malaria') || lowerQuery.includes('ମ୍ୟାଲେରିଆ')) {
    return {
      text: 'Malaria prevention: Use mosquito nets, apply repellent, eliminate breeding sites. Symptoms: fever, chills, headache. Get tested immediately if symptoms occur.',
      accuracy: 0.87
    };
  }
  
  return {
    text: 'Thank you for your health query. For specific medical advice, please consult with a qualified healthcare provider. For emergencies, call 108.',
    accuracy: 0.75
  };
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log('Database initialized with demo data');
});