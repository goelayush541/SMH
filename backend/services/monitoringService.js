const natural = require('natural');
const { detectPumpAndDump, detectFakeNews } = require('./scamDetectionService');

// Mock social media monitoring - in a real implementation, this would use APIs
exports.monitorSocialMedia = async (platform, keywords) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Mock data for demonstration
  const mockPosts = [
    {
      id: 1,
      content: "🚀🚀 $XYZ stock is going to the moon! Get in now before it's too late! #pumpit",
      author: "CryptoGuru",
      platform: "twitter",
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      metrics: {
        likes: 15,
        shares: 42,
        replies: 8
      }
    },
    {
      id: 2,
      content: "Guys, I have insider information about ABC company. Buy now before the big announcement tomorrow!",
      author: "WallStreetInsider",
      platform: "telegram",
      timestamp: new Date(Date.now() - 7200000).toISOString(),
      metrics: {
        views: 150,
        forwards: 23
      }
    },
    {
      id: 3,
      content: "Join my exclusive group for guaranteed 100% returns on your investment. Limited spots available!",
      author: "WealthBuilder",
      platform: "whatsapp",
      timestamp: new Date(Date.now() - 10800000).toISOString(),
      metrics: {
        members: 500
      }
    }
  ];

  // Filter posts by keywords
  const filteredPosts = mockPosts.filter(post => {
    const content = post.content.toLowerCase();
    return keywords.some(keyword => content.includes(keyword.toLowerCase()));
  });

  // Analyze posts for scams
  const analyzedPosts = filteredPosts.map(post => {
    const pumpAndDumpScore = detectPumpAndDump(post.content);
    const fakeNewsScore = detectFakeNews(post.content);
    
    return {
      ...post,
      analysis: {
        pumpAndDumpScore,
        fakeNewsScore,
        riskLevel: pumpAndDumpScore > 0.7 || fakeNewsScore > 0.7 ? 'HIGH' : 
                  pumpAndDumpScore > 0.4 || fakeNewsScore > 0.4 ? 'MEDIUM' : 'LOW'
      }
    };
  });

  return analyzedPosts;
};

exports.checkCorporateAnnouncements = async () => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 800));
  
  // Mock data for demonstration
  const mockAnnouncements = [
    {
      id: 1,
      company: "XYZ Corporation",
      title: "Quarterly Earnings Report",
      content: "XYZ Corporation announces strong Q3 results with revenue growth of 25% year-over-year.",
      source: "BSE",
      timestamp: new Date(Date.now() - 86400000).toISOString(),
      verified: true
    },
    {
      id: 2,
      company: "ABC Technologies",
      title: "URGENT: Major Acquisition Announcement",
      content: "ABC Technologies to acquire DEF Innovations in all-stock deal worth $500M. Act now before stock price surges!",
      source: "Unknown Blog",
      timestamp: new Date(Date.now() - 43200000).toISOString(),
      verified: false
    },
    {
      id: 3,
      company: "Global Pharma Ltd",
      title: "New Drug Approval",
      content: "Global Pharma receives regulatory approval for groundbreaking new treatment.",
      source: "NSE",
      timestamp: new Date(Date.now() - 172800000).toISOString(),
      verified: true
    }
  ];

  return mockAnnouncements;
};