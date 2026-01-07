const Responder = require('../models/Responder');
const User = require('../models/User');
const bcrypt = require('bcryptjs');

exports.register = async (req, res) => {
  try {
    const {
      name,
      role,
      department,
      contact,
      status,
      stationLocation,
      email,
      password,
    } = req.body;

    
    if (!name || !role || !department || !contact) {
      return res.status(400).json({
        message: 'Missing required fields: name, role, department, or contact',
      });
    }

    if (
      !stationLocation ||
      !stationLocation.name ||
      !stationLocation.latitude ||
      !stationLocation.longitude
    ) {
      return res.status(400).json({
        message:
          'Station location with name, latitude, and longitude is required',
      });
    }

    
    if (!email || !password) {
      return res.status(400).json({
        message: 'Email and password are required for responder account',
      });
    }

    
    const normalizedEmail = email.toLowerCase().trim();
    const existingUser = await User.findOne({
      email: { $regex: new RegExp(`^${normalizedEmail}$`, 'i') },
    });
    if (existingUser) {
      return res
        .status(400)
        .json({ message: 'User with this email already exists' });
    }

    
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({
      name,
      email: normalizedEmail,
      password: hashedPassword,
      role: 'Responder',
      dept: department,
    });
    await newUser.save();

    
    const responder = new Responder({
      name,
      role,
      department,
      contact,
      status: status || 'Off Duty',
      stationLocation,
      userId: newUser._id,
    });

    await responder.save();

    
    await responder.populate('userId', '-password');

    res.status(201).json(responder);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAll = async (req, res) => {
  try {
    const responders = await Responder.find()
      .populate('vehicleId')
      .populate('assignedIncident')
      .sort({ createdAt: -1 });
    res.status(200).json(responders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const socket = require('../socket');

exports.update = async (req, res) => {
  try {
    if (!req.params.id) {
      return res.status(400).json({ message: 'Responder ID required' });
    }
    const responder = await Responder.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
      .populate('vehicleId')
      .populate('assignedIncident');

    if (!responder)
      return res.status(404).json({ message: 'Responder not found' });

    
    const io = socket.getIO();
    if (io) {
      io.emit('responder-updated', responder);
    }

    res.status(200).json(responder);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.delete = async (req, res) => {
  try {
    if (!req.params.id) {
      return res.status(400).json({ message: 'Responder ID required' });
    }
    const responder = await Responder.findByIdAndDelete(req.params.id);
    if (!responder)
      return res.status(404).json({ message: 'Responder not found' });

    
    if (responder.userId) {
      await User.findByIdAndDelete(responder.userId);
    }

    res.status(200).json({ message: 'Responder deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
