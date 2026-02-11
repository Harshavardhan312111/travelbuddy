const mongoose = require('mongoose');

const analyticsSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: true,
    default: Date.now
  },
  metrics: {
    totalUsers: {
      type: Number,
      default: 0
    },
    totalTrips: {
      type: Number,
      default: 0
    },
    activeTrips: {
      type: Number,
      default: 0
    },
    totalMessages: {
      type: Number,
      default: 0
    },
    totalMatches: {
      type: Number,
      default: 0
    },
    tripDestinations: {
      type: Map,
      of: Number,
      default: {}
    },
    userActivity: {
      type: Map,
      of: Number,
      default: {}
    }
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Analytics', analyticsSchema);
