const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

router.post('/register', authController.register);
router.post('/login', authController.login);
router.get(
  '/users',
  authMiddleware,
  roleMiddleware('Admin', 'Dispatcher', 'Responder'),
  authController.getAllUsers
);
router.get('/users/:id', authMiddleware, authController.getUserById);
router.put('/users/:id', authMiddleware, authController.updateUser);
router.delete(
  '/users/:id',
  authMiddleware,
  roleMiddleware('Admin'),
  authController.deleteUser
);

module.exports = router;
