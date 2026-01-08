const mongoose = require('mongoose');

const responderSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    required: true,
  },
  department: {
    type: String,
    required: true,
    enum: ['Police', 'Fire', 'Medical', 'Coast Guard'],
  },
  contact: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: [
      'Available',
      'On Duty',
      'En Route',
      'On Scene',
      'Deployed',
      'Off Duty',
    ],
    default: 'Off Duty',
  },
  vehicleId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Vehicle',
  },
  assignedIncident: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Incident',
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  stationLocation: {
    name: {
      type: String,
      required: true,
    },
    address: {
      type: String,
    },
    latitude: {
      type: Number,
      required: true,
    },
    longitude: {
      type: Number,
      required: true,
    },
  },
  currentLocation: {
    latitude: {
      type: Number,
    },
    longitude: {
      type: Number,
    },
    lastUpdated: {
      type: Date,
    },
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});


responderSchema.pre('save', async function () {
  this.updatedAt = Date.now();
});

module.exports = mongoose.model('Responder', responderSchema);
