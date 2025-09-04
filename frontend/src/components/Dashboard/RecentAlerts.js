import React, { useState, useEffect } from 'react';
import { alertsAPI } from '../../utils/api';
const RecentAlerts = () => {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
  const fetchAlerts = async () => {
    try {
      const response = await alertsAPI.getAlerts({ limit: 5 });
      setAlerts(response.data.alerts);
    } catch (error) {
      console.error('Error fetching alerts:', error);
    }
  };

  fetchAlerts();
}, []);

  const getSeverityClass = (severity) => {
    switch (severity) {
      case 'critical': return 'severity-critical';
      case 'high': return 'severity-high';
      case 'medium': return 'severity-medium';
      case 'low': return 'severity-low';
      default: return '';
    }
  };

  return (
    <div className="recent-alerts">
      <h3>Recent Alerts</h3>
      <div className="alerts-list">
        {alerts.map(alert => (
          <div key={alert.id} className={`alert-item ${getSeverityClass(alert.severity)}`}>
            <div className="alert-message">{alert.message}</div>
            <div className="alert-meta">
              <span className="alert-type">{alert.type.replace('_', ' ')}</span>
              <span className="alert-time">
                {new Date(alert.timestamp).toLocaleTimeString()}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentAlerts;