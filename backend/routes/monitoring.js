const express = require('express');
const router = express.Router();
const { monitorSocialMedia, checkCorporateAnnouncements } = require('../services/monitoringService');

router.post('/social-media', async (req, res) => {
  try {
    const { platform, keywords } = req.body;
    
    if (!platform || !keywords) {
      return res.status(400).json({ error: 'Platform and keywords are required' });
    }
    
    const results = await monitorSocialMedia(platform, keywords);
    res.json(results);
  } catch (error) {
    console.error('Monitoring error:', error);
    res.status(500).json({ error: 'Internal server error during monitoring' });
  }
});

router.get('/corporate-announcements', async (req, res) => {
  try {
    const results = await checkCorporateAnnouncements();
    res.json(results);
  } catch (error) {
    console.error('Announcement check error:', error);
    res.status(500).json({ error: 'Internal server error during announcement verification' });
  }
});

module.exports = router;