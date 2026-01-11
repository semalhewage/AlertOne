const express = require('express');
const router = express.Router();
const messageController = require('../controllers/messageController');
const { authMiddleware } = require('../middleware/auth');

router.get('/conversations/:userId', authMiddleware, messageController.getConversations);
router.get('/:userId/:otherUserId', authMiddleware, messageController.getMessages);
router.post('/send', authMiddleware, messageController.sendMessage);
router.put('/:messageId/read', authMiddleware, messageController.markAsRead);
router.put('/:userId/:otherUserId/read-all', authMiddleware, messageController.markConversationAsRead);
router.get('/unread/:userId', authMiddleware, messageController.getUnreadCount);

module.exports = router;
