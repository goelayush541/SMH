const express = require('express');
const router = express.Router();
const Alert = require('../models/Alert');
const FraudPattern = require('../models/FraudPattern');

// Get dashboard statistics
router.get('/stats', async (req, res) => {
  try {
    const totalAlerts = await Alert.countDocuments();
    const verifiedFrauds = await Alert.countDocuments({ severity: { $in: ['high', 'critical'] } });
    const resolvedAlerts = await Alert.countDocuments({ resolved: true });
    
    // Mock data for demonstration
    const stats = {
      totalAlerts,
      verifiedFrauds,
      resolvedAlerts,
      preventedLosses: 1250000, // This would be calculated from actual data
      socialMediaScans: 3842,   // This would be tracked in a separate collection
      activeMonitoring: 12       // Number of active monitoring tasks
    };

    res.json(stats);
  } catch (error) {
    console.error('Dashboard stats error:', error);
    res.status(500).json({ error: 'Server error fetching dashboard stats' });
  }
});

// Get fraud patterns
router.get('/patterns', async (req, res) => {
  try {
    const patterns = await FraudPattern.find({ isActive: true });
    res.json(patterns);
  } catch (error) {
    console.error('Fraud patterns error:', error);
    res.status(500).json({ error: 'Server error fetching fraud patterns' });
  }
});

// Get recent activity
router.get('/activity', async (req, res) => {
  try {
    const { limit = 10 } = req.query;
    const activity = await Alert.find()
      .sort({ timestamp: -1 })
      .limit(parseInt(limit))
      .populate('relatedPattern', 'type description');
    
    res.json(activity);
  } catch (error) {
    console.error('Recent activity error:', error);
    res.status(500).json({ error: 'Server error fetching recent activity' });
  }
});

module.exports = router;