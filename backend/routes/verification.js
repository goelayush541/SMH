const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const { 
  verifyAdvisor, 
  verifyBroker, 
  verifyPlatform, 
  verifyAnnouncement 
} = require('../services/verificationService');

router.post('/', 
  [
    body('type').isIn(['advisor', 'broker', 'platform', 'announcement']),
    body('query').isLength({ min: 1 }).trim().escape()
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { type, query } = req.body;
      let result;

      switch (type) {
        case 'advisor':
          result = await verifyAdvisor(query);
          break;
        case 'broker':
          result = await verifyBroker(query);
          break;
        case 'platform':
          result = await verifyPlatform(query);
          break;
        case 'announcement':
          result = await verifyAnnouncement(query);
          break;
        default:
          return res.status(400).json({ error: 'Invalid verification type' });
      }

      res.json(result);
    } catch (error) {
      console.error('Verification error:', error);
      res.status(500).json({ error: 'Internal server error during verification' });
    }
  }
);

module.exports = router;