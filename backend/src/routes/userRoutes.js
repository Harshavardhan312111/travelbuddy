const express = require('express');
const router = express.Router();
const { protect, adminOnly } = require('../middleware/authMiddleware');
const { 
  getUserProfile,
  updateUserProfile,
  getUserTrips,
  getUserNotifications,
  markNotificationAsRead,
  getAllUsers,
  updateUserRole,
  verifyUser
} = require('../controllers/userController');

router.get('/:id', getUserProfile);
router.use(protect);
router.put('/profile', updateUserProfile);
router.get('/:id/trips', getUserTrips);
router.get('/notifications', getUserNotifications);
router.put('/notifications/:id/read', markNotificationAsRead);
router.get('/admin/users', protect, adminOnly, getAllUsers);
router.put('/admin/users/:id/role', protect, adminOnly, updateUserRole);
router.put('/admin/users/:id/verify', protect, adminOnly, verifyUser);

module.exports = router;
