const legitimateAdvisors = require('../data/legitimateAdvisors.json');
const legitimateBrokers = require('../data/legitimateBrokers.json');

const simulateSebiLookup = (query, database) => {
  const normalizedQuery = query.toLowerCase().trim();
  
  const byId = database.find(item => 
    item.registrationId && item.registrationId.toLowerCase() === normalizedQuery
  );
  
  if (byId) return byId;
  
  const byName = database.find(item => 
    item.name && item.name.toLowerCase().includes(normalizedQuery)
  );
  
  return byName || null;
};

exports.verifyAdvisor = async (query) => {
  const result = simulateSebiLookup(query, legitimateAdvisors);
  
  if (result) {
    return {
      verified: true,
      details: result,
      timestamp: new Date().toISOString()
    };
  }
  
  return {
    verified: false,
    reason: 'Not found in SEBI registered investment advisors database',
    alternatives: legitimateAdvisors.slice(0, 3),
    timestamp: new Date().toISOString()
  };
};

exports.verifyBroker = async (query) => {
  const result = simulateSebiLookup(query, legitimateBrokers);
  
  if (result) {
    return {
      verified: true,
      details: result,
      timestamp: new Date().toISOString()
    };
  }
  
  return {
    verified: false,
    reason: 'Not found in SEBI registered stock brokers database',
    alternatives: legitimateBrokers.slice(0, 3),
    timestamp: new Date().toISOString()
  };
};

exports.verifyPlatform = async (query) => {
  const scamIndicators = [
    'unlimited returns', 'guaranteed profit', 'secret strategy', 
    'no risk', 'double your money', '100% safe'
  ];
  
  const hasScamIndicator = scamIndicators.some(indicator => 
    query.toLowerCase().includes(indicator)
  );
  
  if (hasScamIndicator) {
    return {
      verified: false,
      reason: 'Platform uses known scam terminology',
      timestamp: new Date().toISOString()
    };
  }
  
  return {
    verified: null,
    reason: 'Unable to verify platform. Exercise caution and check with SEBI directly.',
    timestamp: new Date().toISOString()
  };
};

exports.verifyAnnouncement = async (query) => {
  const redFlags = [
    'urgent', 'limited time', 'exclusive', 'confidential',
    'cannot disclose', 'inside information', 'act now'
  ];
  
  const redFlagsFound = redFlags.filter(flag => 
    query.toLowerCase().includes(flag)
  );
  
  if (redFlagsFound.length > 0) {
    return {
      verified: false,
      reason: `Announcement contains suspicious language: ${redFlagsFound.join(', ')}`,
      timestamp: new Date().toISOString()
    };
  }
  
  return {
    verified: null,
    reason: 'Unable to automatically verify announcement. Check official exchange websites for confirmation.',
    timestamp: new Date().toISOString()
  };
};