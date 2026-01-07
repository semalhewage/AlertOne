const Service = require('../models/Service');
const Responder = require('../models/Responder');

exports.create = async (req, res) => {
  try {
    const { name, icon, color, description } = req.body;
    if (!name || !description) {
      return res.status(400).json({ message: 'Name and description required' });
    }
    const existing = await Service.findOne({ name });
    if (existing)
      return res.status(400).json({ message: 'Service already exists' });

    const service = new Service({ name, icon, color, description });
    await service.save();
    res.status(201).json(service);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAll = async (req, res) => {
  try {
    const services = await Service.find().sort({ createdAt: -1 });

    const servicesWithCounts = await Promise.all(
      services.map(async (service) => {
        const count = await Responder.countDocuments({
          department: service.name,
        });
        return {
          ...service.toObject(),
          activeUnits: count,
        };
      })
    );

    res.status(200).json(servicesWithCounts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    if (!req.params.id) {
      return res.status(400).json({ message: 'Service ID required' });
    }
    const service = await Service.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!service) return res.status(404).json({ message: 'Service not found' });
    res.status(200).json(service);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.delete = async (req, res) => {
  try {
    if (!req.params.id) {
      return res.status(400).json({ message: 'Service ID required' });
    }
    const service = await Service.findByIdAndDelete(req.params.id);
    if (!service) return res.status(404).json({ message: 'Service not found' });
    res.status(200).json({ message: 'Service deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
