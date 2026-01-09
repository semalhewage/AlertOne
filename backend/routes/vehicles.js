const express = require('express');
const router = express.Router();
const vehicleController = require('../controllers/vehicleController');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

router.post('/', authMiddleware, roleMiddleware('Admin', 'Dispatcher'), vehicleController.createVehicle);
router.get('/', authMiddleware, vehicleController.getAllVehicles);
router.put('/:id', authMiddleware, roleMiddleware('Admin', 'Dispatcher'), vehicleController.updateVehicle);
router.delete('/:id', authMiddleware, roleMiddleware('Admin'), vehicleController.deleteVehicle);
router.patch('/:id/maintenance', authMiddleware, roleMiddleware('Admin', 'Dispatcher'), vehicleController.updateMaintenance);

module.exports = router;
