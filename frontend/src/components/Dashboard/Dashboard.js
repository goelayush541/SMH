import React, { useState, useEffect } from 'react';
import StatsOverview from './StatsOverview';
import RecentAlerts from './RecentAlerts';
import FraudPatternChart from './FraudPatternChart';
import { dashboardAPI } from '../../utils/api';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalAlerts: 0,
    verifiedFrauds: 0,
    preventedLosses: 0,
    socialMediaScans: 0
  });

  useEffect(() => {
  const fetchStats = async () => {
    try {
      const response = await dashboardAPI.getStats();
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
    }
  };

  fetchStats();
}, []);

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Investor Shield Dashboard</h1>
        <p>Monitoring and preventing securities fraud in real-time</p>
      </div>
      
      <StatsOverview stats={stats} />
      
      <div className="dashboard-grid">
        <div className="grid-column">
          <FraudPatternChart />
        </div>
        <div className="grid-column">
          <RecentAlerts />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;