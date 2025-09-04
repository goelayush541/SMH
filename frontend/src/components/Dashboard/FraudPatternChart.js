import React from 'react';

const FraudPatternChart = () => {
  // Mock data for demonstration
  const fraudData = [
    { type: 'Pump and Dump', count: 45 },
    { type: 'Fake Advisors', count: 32 },
    { type: 'Fake Platforms', count: 28 },
    { type: 'False Announcements', count: 37 }
  ];

  return (
    <div className="fraud-pattern-chart">
      <h3>Fraud Pattern Distribution</h3>
      <div className="chart-container">
        {fraudData.map(item => (
          <div key={item.type} className="chart-item">
            <div className="chart-label">
              <span>{item.type}</span>
              <span>{item.count} cases</span>
            </div>
            <div className="chart-bar">
              <div 
                className="chart-fill" 
                style={{ width: `${(item.count / 100) * 100}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FraudPatternChart;