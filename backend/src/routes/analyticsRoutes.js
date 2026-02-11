const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/authMiddleware');
const { 
  getSystemAnalytics,
  getUserActivityAnalytics,
  getTripAnalytics,
  getMessageAnalytics,
  saveDailyAnalytics
} = require('../controllers/analyticsController');

router.get('/system', getSystemAnalytics);
router.get('/user-activity', getUserActivityAnalytics);
router.get('/trips', getTripAnalytics);
router.get('/messages', getMessageAnalytics);
router.post('/daily', protect, admin, async (req, res) => {
  try {
    const result = await saveDailyAnalytics();
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
