const mongoose = require('mongoose');

const fraudPatternSchema = new mongoose.Schema({
  type: {
    type: String,
    required: true,
    enum: ['pump_and_dump', 'fake_advisor', 'fake_platform', 'false_announcement', 'other']
  },
  pattern: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  severity: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium'
  },
  keywords: [String],
  examples: [String],
  detectionRules: {
    type: Map,
    of: mongoose.Schema.Types.Mixed
  },
  isActive: {
    type: Boolean,
    default: true
  },
  lastDetected: Date,
  detectionCount: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('FraudPattern', fraudPatternSchema);