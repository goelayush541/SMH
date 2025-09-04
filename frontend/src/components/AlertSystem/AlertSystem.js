import React, { useState, useEffect } from 'react';
import AlertCard from './AlertCard';
import { alertsAPI } from '../../utils/api';

const AlertSystem = () => {
  const [alerts, setAlerts] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
  const fetchAlerts = async () => {
    try {
      const response = await alertsAPI.getAlerts();
      setAlerts(response.data.alerts);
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