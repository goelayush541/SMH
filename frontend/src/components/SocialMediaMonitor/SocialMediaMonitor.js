import React, { useState } from 'react';
import { monitoringAPI } from '../../utils/api';
const SocialMediaMonitor = () => {
  const [platform, setPlatform] = useState('twitter');
  const [keywords, setKeywords] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleMonitor = async (e) => {
  e.preventDefault();
  if (!keywords.trim()) return;
  
  setLoading(true);
  try {
    const keywordList = keywords.split(',').map(k => k.trim());
    const response = await monitoringAPI.monitorSocialMedia({
      platform,
      keywords: keywordList
    });
    setResults(response.data);
  } catch (error) {
    console.error('Monitoring error:', error);
    setResults([]);
  } finally {
    setLoading(false);
  }
};

  const getRiskClass = (riskLevel) => {
    switch (riskLevel) {
      case 'HIGH': return 'risk-high';
      case 'MEDIUM': return 'risk-medium';
      case 'LOW': return 'risk-low';
      default: return '';
    }
  };

  return (
    <div className="social-monitor">
      <div className="monitor-header">
        <h2>Social Media Monitoring</h2>
        <p>Monitor social media platforms for suspicious investment advice and scams</p>
      </div>
      
      <div className="monitor-controls">
        <div className="form-group">
          <label>Platform:</label>
          <select 
            value={platform} 
            onChange={(e) => setPlatform(e.target.value)}
          >
            <option value="twitter">Twitter</option>
            <option value="telegram">Telegram</option>
            <option value="whatsapp">WhatsApp</option>
            <option value="facebook">Facebook</option>
          </select>
        </div>
        
        <form onSubmit={handleMonitor} className="monitor-form">
          <div className="form-group">
            <label>Keywords (comma-separated):</label>
            <input
              type="text"
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
              placeholder="e.g., stock tips, investment, guaranteed returns"
              required
            />
          </div>
          <button type="submit" disabled={loading}>
            {loading ? 'Monitoring...' : 'Start Monitoring'}
          </button>
        </form>
      </div>
      
      {results && (
        <div className="monitor-results">
          <h3>Monitoring Results ({results.length} items found)</h3>
          
          {results.length === 0 ? (
            <div className="no-results">
              <p>No suspicious content found for the specified keywords.</p>
            </div>
          ) : (
            <div className="results-list">
              {results.map(result => (
                <div key={result.id} className={`result-item ${getRiskClass(result.analysis.riskLevel)}`}>
                  <div className="result-content">
                    <p>{result.content}</p>
                    <div className="result-meta">
                      <span className="result-author">By {result.author} on {result.platform}</span>
                      <span className="result-time">
                        {new Date(result.timestamp).toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <div className="result-analysis">
                    <div className="analysis-score">
                      <span>Pump &amp; Dump: {(result.analysis.pumpAndDumpScore * 100).toFixed(0)}%</span>
                      <div className="score-bar">
                        <div 
                          className="score-fill" 
                          style={{ width: `${result.analysis.pumpAndDumpScore * 100}%` }}
                        ></div>
                      </div>
                    </div>
                    <div className="analysis-score">
                      <span>Fake News: {(result.analysis.fakeNewsScore * 100).toFixed(0)}%</span>
                      <div className="score-bar">
                        <div 
                          className="score-fill" 
                          style={{ width: `${result.analysis.fakeNewsScore * 100}%` }}
                        ></div>
                      </div>
                    </div>
                    <div className="risk-level">
                      Risk: <strong>{result.analysis.riskLevel}</strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SocialMediaMonitor;