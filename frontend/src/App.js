import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard/Dashboard';
import VerificationTool from './components/VerificationTool/VerificationTool';
import AlertSystem from './components/AlertSystem/AlertSystem';
import SocialMediaMonitor from './components/SocialMediaMonitor/SocialMediaMonitor';
import Navigation from './components/Navigation/Navigation';
import Login from './components/Auth/Login';
import './styles/main.scss';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [user, setUser] = useState(null);
  const [showLogin, setShowLogin] = useState(false);

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      try {
        setUser(JSON.parse(userData));
        setShowLogin(false);
      } catch (error) {
        console.error('Error parsing user data:', error);
        handleLogout();
      }
    } else {
      setShowLogin(true);
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    setShowLogin(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setShowLogin(true);
  };

  const renderContent = () => {
    if (showLogin) {
      return <Login onLogin={handleLogin} />;
    }

    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'verification':
        return <VerificationTool />;
      case 'alerts':
        return <AlertSystem />;
      case 'monitoring':
        return <SocialMediaMonitor />;
      case 'admin':
        return <div className="admin-panel"><h2>Admin Panel</h2><p>Admin features coming soon.</p></div>;
      default:
        return <Dashboard />;
    }
  };

  if (showLogin) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="app">
      <Navigation 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        user={user}
        onLogout={handleLogout}
      />
      <main className="main-content">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;