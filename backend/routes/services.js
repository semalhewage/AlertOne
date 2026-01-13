const express = require('express');
const router = express.Router();
const serviceController = require('../controllers/serviceController');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

router.post('/', authMiddleware, roleMiddleware('Admin'), serviceController.create);
router.get('/', serviceController.getAll);
router.put('/:id', authMiddleware, roleMiddleware('Admin'), serviceController.update);
router.delete('/:id', authMiddleware, roleMiddleware('Admin'), serviceController.delete);

module.exports = router;
