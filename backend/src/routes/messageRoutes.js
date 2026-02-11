const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { 
  sendMessage,
  getMessagesBetweenUsers,
  getUserConversations,
  markAsRead,
  getUnreadCount
} = require('../controllers/messageController');

router.use(protect);

router.post('/send', sendMessage);
router.get('/conversation/:userId', getMessagesBetweenUsers);
router.get('/conversations', getUserConversations);
router.put('/read/:messageId', markAsRead);
router.get('/unread-count', getUnreadCount);

module.exports = router;
