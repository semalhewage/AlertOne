const express = require('express');
const router = express.Router();
const logController = require('../controllers/logController');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

router.get('/', authMiddleware, roleMiddleware('Admin', 'Dispatcher'), logController.getAll);
router.get('/stats', authMiddleware, roleMiddleware('Admin', 'Dispatcher'), logController.getStats);
router.get('/export', authMiddleware, roleMiddleware('Admin', 'Dispatcher'), logController.exportCSV);
router.get('/:id', authMiddleware, roleMiddleware('Admin', 'Dispatcher'), logController.getById);
router.post('/', authMiddleware, logController.create);

module.exports = router;
