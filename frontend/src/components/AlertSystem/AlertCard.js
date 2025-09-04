import React, { useState, useEffect } from 'react';
import AlertCard from './AlertCard';

const AlertSystem = () => {
  const [alerts, setAlerts] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        // Mock data for demonstration
        const mockAlerts = [
          {
            id: 1,
            type: 'social_media',
            message: 'Potential pump and dump scheme detected on Twitter for stock $XYZ',
            severity: 'high',
            source: 'Twitter API',
            timestamp: new Date(Date.now() - 3600000),
            resolved: false
          },
          {
            id: 2,
            type: 'corporate_announcement',
            message: 'Fake corporate announcement detected for ABC Technologies',
            severity: 'medium',
            source: 'NSE Scraper',
            timestamp: new Date(Date.now() - 7200000),
            resolved: false
          },
          {
            id: 3,
            type: 'platform',
            message: 'Unverified trading platform "QuickGains" promoting guaranteed returns',
            severity: 'critical',
            source: 'Web Crawler',
            timestamp: new Date(Date.now() - 10800000),
            resolved: true
          },
          {
            id: 4,
            type: 'advisor',
            message: 'Unregistered investment advisor "WealthBuilders" targeting retirees',
            severity: 'high',
            source: 'SEBI Database',
            timestamp: new Date(Date.now() - 14400000),
            resolved: false
          }
        ];
        setAlerts(mockAlerts);
      } catch (error) {
        console.error('Error fetching alerts:', error);
      }
    };

    fetchAlerts();
  }, []);

  const filteredAlerts = filter === 'all' 
    ? alerts 
    : alerts.filter(alert => alert.severity === filter);

  return (
    <div className="alert-system">
      <div className="alert-header">
        <h2>Fraud Alert System</h2>
        <p>Review and manage detected fraud alerts</p>
      </div>
      
      <div className="alert-controls">
        <div className="filter-group">
          <label>Filter by severity:</label>
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All Alerts</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>
        
        <div className="alert-stats">
          <span>Total: {alerts.length}</span>
          <span>Resolved: {alerts.filter(a => a.resolved).length}</span>
          <span>Pending: {alerts.filter(a => !a.resolved).length}</span>
        </div>
      </div>
      
      <div className="alerts-container">
        {filteredAlerts.length === 0 ? (
          <div className="no-alerts">
            <p>No alerts match the selected filter.</p>
          </div>
        ) : (
          filteredAlerts.map(alert => (
            <AlertCard key={alert.id} alert={alert} />
          ))
        )}
      </div>
    </div>
  );
};

export default AlertSystem;