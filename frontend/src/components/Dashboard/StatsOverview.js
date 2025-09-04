import React from 'react';

const StatsOverview = ({ stats }) => {
  return (
    <div className="stats-overview">
      <div className="stat-card">
        <div className="stat-value">{stats.totalAlerts}</div>
        <div className="stat-label">Total Alerts</div>
      </div>
      <div className="stat-card warning">
        <div className="stat-value">{stats.verifiedFrauds}</div>
        <div className="stat-label">Verified Frauds</div>
      </div>
      <div className="stat-card success">
        <div className="stat-value">${stats.preventedLosses.toLocaleString()}</div>
        <div className="stat-label">Prevented Losses</div>
      </div>
      <div className="stat-card">
        <div className="stat-value">{stats.socialMediaScans}</div>
        <div className="stat-label">Social Media Scans</div>
      </div>
    </div>
  );
};

export default StatsOverview;