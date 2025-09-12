import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Alerts from './pages/Alerts';
import Analytics from './pages/Analytics';
import Users from './pages/Users';
import Settings from './pages/Settings';
import Landing from './pages/Landing';
import './App.css';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? 'dark' : ''}>
      <Router>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/dashboard" element={
            <Layout darkMode={darkMode} setDarkMode={setDarkMode}>
              <Dashboard />
            </Layout>
          } />
          <Route path="/alerts" element={
            <Layout darkMode={darkMode} setDarkMode={setDarkMode}>
              <Alerts />
            </Layout>
          } />
          <Route path="/analytics" element={
            <Layout darkMode={darkMode} setDarkMode={setDarkMode}>
              <Analytics />
            </Layout>
          } />
          <Route path="/users" element={
            <Layout darkMode={darkMode} setDarkMode={setDarkMode}>
              <Users />
            </Layout>
          } />
          <Route path="/settings" element={
            <Layout darkMode={darkMode} setDarkMode={setDarkMode}>
              <Settings />
            </Layout>
          } />
        </Routes>
      </Router>
    </div>
  );
}

export default App;