const Vehicle = require('../models/Vehicle');

exports.createVehicle = async (req, res) => {
  try {
    const { vehicleId, type, service } = req.body;
    if (!vehicleId || !type || !service) {
      return res.status(400).json({ message: 'Missing required fields' });
    }
    const existingVehicle = await Vehicle.findOne({ vehicleId });
    if (existingVehicle)
      return res.status(400).json({ message: 'Vehicle ID already exists' });

    const vehicle = new Vehicle({ vehicleId, type, service });
    await vehicle.save();
    res.status(201).json(vehicle);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllVehicles = async (req, res) => {
  try {
    const vehicles = await Vehicle.find().sort({ createdAt: -1 });
    res.status(200).json(vehicles);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateVehicle = async (req, res) => {
  try {
    if (!req.params.id) {
      return res.status(400).json({ message: 'Vehicle ID required' });
    }
    const vehicle = await Vehicle.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!vehicle) return res.status(404).json({ message: 'Vehicle not found' });
    res.status(200).json(vehicle);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteVehicle = async (req, res) => {
  try {
    if (!req.params.id) {
      return res.status(400).json({ message: 'Vehicle ID required' });
    }
    const vehicle = await Vehicle.findByIdAndDelete(req.params.id);
    if (!vehicle) return res.status(404).json({ message: 'Vehicle not found' });
    res.status(200).json({ message: 'Vehicle deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateMaintenance = async (req, res) => {
  try {
    if (!req.params.id) {
      return res.status(400).json({ message: 'Vehicle ID required' });
    }
    if (!req.body.status) {
      return res.status(400).json({ message: 'Status required' });
    }
    const vehicle = await Vehicle.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status, lastMaintenance: new Date() },
      { new: true, runValidators: true }
    );
    if (!vehicle) return res.status(404).json({ message: 'Vehicle not found' });
    res.status(200).json(vehicle);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
