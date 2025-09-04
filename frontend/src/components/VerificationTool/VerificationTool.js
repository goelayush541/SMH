import React, { useState } from 'react';
import { verificationAPI } from '../../utils/api';
const VerificationTool = () => {
  const [searchType, setSearchType] = useState('advisor');
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
  e.preventDefault();
  if (!searchQuery.trim()) return;
  
  setLoading(true);
  try {
    const response = await verificationAPI.verify({
      type: searchType,
      query: searchQuery
    });
    setResults(response.data);
  } catch (error) {
    console.error('Verification error:', error);
    setResults({ error: 'Failed to verify. Please try again.' });
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="verification-tool">
      <div className="tool-header">
        <h2>Advisor & Platform Verification</h2>
        <p>Verify the legitimacy of investment advisors, platforms, and announcements</p>
      </div>
      
      <div className="verification-form">
        <div className="form-group">
          <label>Verification Type:</label>
          <select 
            value={searchType} 
            onChange={(e) => setSearchType(e.target.value)}
          >
            <option value="advisor">Investment Advisor</option>
            <option value="broker">Stock Broker</option>
            <option value="platform">Trading Platform</option>
            <option value="announcement">Corporate Announcement</option>
          </select>
        </div>
        
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Enter ${searchType} name, ID, or URL to verify`}
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Verifying...' : 'Verify'}
          </button>
        </form>
      </div>
      
      {results && (
        <div className={`verification-results ${results.verified ? 'verified' : 'not-verified'}`}>
          <h3>Verification Results</h3>
          {results.error ? (
            <div className="result-error">
              <i className="fas fa-exclamation-circle"></i>
              <p>{results.error}</p>
            </div>
          ) : results.verified ? (
            <div className="result-success">
              <i className="fas fa-check-circle"></i>
              <p>This {searchType} is verified and legitimate.</p>
              {results.details && (
                <div className="result-details">
                  <h4>Details:</h4>
                  <pre>{JSON.stringify(results.details, null, 2)}</pre>
                </div>
              )}
            </div>
          ) : (
            <div className="result-warning">
              <i className="fas fa-exclamation-triangle"></i>
              <p>Warning: This {searchType} could not be verified.</p>
              {results.reason && <p>Reason: {results.reason}</p>}
              {results.alternatives && results.alternatives.length > 0 && (
                <div className="alternatives">
                  <h4>Suggested legitimate alternatives:</h4>
                  <ul>
                    {results.alternatives.map((alt, index) => (
                      <li key={index}>{alt.name} - {alt.registrationId}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default VerificationTool;