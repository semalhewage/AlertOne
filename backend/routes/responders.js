const express = require('express');
const router = express.Router();
const responderController = require('../controllers/responderController');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

router.post(
  '/',
  authMiddleware,
  roleMiddleware('Admin', 'Dispatcher'),
  responderController.register
);
router.get('/', authMiddleware, responderController.getAll);
router.put(
  '/:id',
  authMiddleware,
  roleMiddleware('Admin', 'Dispatcher', 'Responder'),
  responderController.update
);
router.delete(
  '/:id',
  authMiddleware,
  roleMiddleware('Admin'),
  responderController.delete
);

module.exports = router;
