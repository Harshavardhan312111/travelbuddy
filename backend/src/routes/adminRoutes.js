const express = require('express');
const router = express.Router();
const { protect, adminOnly } = require('../middleware/authMiddleware');
const { 
  getAdminDashboard,
  getAllUsers,
  getAllTrips,
  getAllMessages,
  getAnalyticsData,
  generateDailyReport,
  deleteUser,
  deleteTrip,
  deleteMessage
} = require('../controllers/adminController');

router.use(protect, adminOnly);
router.get('/dashboard', getAdminDashboard);
router.get('/users', getAllUsers);
router.delete('/users/:id', deleteUser);
router.get('/trips', getAllTrips);
router.delete('/trips/:id', deleteTrip);
router.get('/messages', getAllMessages);
router.delete('/messages/:id', deleteMessage);
router.get('/analytics', getAnalyticsData);
router.post('/analytics/daily', generateDailyReport);

module.exports = router;
