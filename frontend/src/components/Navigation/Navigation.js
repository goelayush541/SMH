import React from 'react';

const Navigation = ({ activeTab, setActiveTab, user, onLogout }) => {
  return (
    <nav className="navigation">
      <div className="nav-header">
        <h2><i className="fas fa-shield-alt shield-icon"></i> Investor Shield</h2>
        {user && (
          <div className="user-info">
            <span className="user-name">Welcome, {user.name}</span>
            <span className="user-role">({user.role})</span>
            <button onClick={onLogout} className="logout-btn">
              <i className="fas fa-sign-out-alt"></i> Logout
            </button>
          </div>
        )}
      </div>
      <div className="nav-items">
        <div 
          className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          <i className="fas fa-tachometer-alt"></i>
          <span>Dashboard</span>
        </div>
        <div 
          className={`nav-item ${activeTab === 'verification' ? 'active' : ''}`}
          onClick={() => setActiveTab('verification')}
        >
          <i className="fas fa-check-circle"></i>
          <span>Verification Tool</span>
        </div>
        <div 
          className={`nav-item ${activeTab === 'monitoring' ? 'active' : ''}`}
          onClick={() => setActiveTab('monitoring')}
        >
          <i className="fas fa-search"></i>
          <span>Social Monitoring</span>
        </div>
        <div 
          className={`nav-item ${activeTab === 'alerts' ? 'active' : ''}`}
          onClick={() => setActiveTab('alerts')}
        >
          <i className="fas fa-bell"></i>
          <span>Alerts</span>
        </div>
        {user && user.role === 'admin' && (
          <div 
            className={`nav-item ${activeTab === 'admin' ? 'active' : ''}`}
            onClick={() => setActiveTab('admin')}
          >
            <i className="fas fa-cog"></i>
            <span>Admin Panel</span>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;