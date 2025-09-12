# Public Health Chatbot Admin Dashboard

A modern, responsive admin dashboard for managing a public health chatbot system built with React, Vite, and Tailwind CSS.

## 🚀 Features

- **Modern UI**: Clean, responsive design with dark/light mode toggle
- **Dashboard Overview**: Key metrics and recent activity
- **Alerts Management**: Add, upload, search, and filter health alerts
- **Analytics**: Interactive charts showing performance metrics
- **Settings**: Comprehensive configuration options
- **Responsive**: Works on desktop and mobile devices

## 🛠️ Tech Stack

- **React 19** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS v4** - Styling
- **React Router** - Navigation
- **Recharts** - Data visualization
- **Lucide React** - Icons

## 📦 Installation

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit `http://localhost:5173`

## 🎯 Usage

### Landing Page
- Visit the root URL to see the project landing page
- Click "Admin Dashboard" to access the dashboard

### Dashboard Features
- **Dashboard**: Overview with key metrics and recent alerts
- **Alerts**: Manage outbreak alerts with search and filter
- **Analytics**: View performance charts and metrics
- **Settings**: Configure notifications, system, and security settings

### Dark Mode
- Toggle between light and dark themes using the moon/sun icon in the top navbar

## 📁 Project Structure

```
src/
├── components/
│   └── Layout.jsx          # Main layout with sidebar and navbar
├── pages/
│   ├── Landing.jsx         # Landing page
│   ├── Dashboard.jsx       # Main dashboard
│   ├── Alerts.jsx          # Alerts management
│   ├── Analytics.jsx       # Analytics and charts
│   └── Settings.jsx        # Settings page
├── data/
│   └── mockData.js         # Mock data for development
├── App.jsx                 # Main app component with routing
├── main.jsx               # App entry point
└── index.css              # Global styles
```

## 🎨 Customization

### Colors
The dashboard uses a blue color scheme by default. You can customize colors in `tailwind.config.js`:

```javascript
colors: {
  primary: {
    50: '#eff6ff',
    500: '#3b82f6',
    600: '#2563eb',
    700: '#1d4ed8',
  }
}
```

### Mock Data
Update the mock data in `src/data/mockData.js` to customize the sample content.

## 🚀 Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 📊 Features Overview

### Dashboard
- Real-time statistics cards
- Recent alerts display
- Quick action buttons
- Responsive grid layout

### Alerts Management
- Add alerts manually via form
- Upload CSV/JSON files (mock implementation)
- Search and filter functionality
- Sortable table with status indicators

### Analytics
- Line chart for queries over time
- Bar chart for accuracy vs target
- Progress bar for awareness growth
- Language usage distribution
- Performance metrics

### Settings
- Notification preferences
- System configuration
- Security settings
- Data management options

## 🎯 SIH Demo Ready

This dashboard is specifically designed for Smart India Hackathon demonstrations with:
- Professional landing page
- Comprehensive feature set
- Mock data for realistic demos
- Responsive design for various screen sizes
- Dark/light mode for accessibility

## 📝 License

This project is created for Smart India Hackathon 2024.