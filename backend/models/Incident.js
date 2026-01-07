const mongoose = require('mongoose');

const incidentSchema = new mongoose.Schema(
  {
    trackingId: { type: String, required: true, unique: true },
    type: {
      type: String,
      enum: ['Fire', 'Police', 'Medical', 'Coast Guard'],
      required: true,
    },
    location: {
      address: { type: String, required: true },
      coordinates: {
        lat: { type: Number, required: true },
        lng: { type: Number, required: true },
      },
    },
    description: { type: String, required: true },
    reportedBy: {
      name: { type: String, required: true },
      contact: { type: String, required: true },
    },
    priority: {
      type: String,
      enum: ['Low', 'Medium', 'High', 'Critical'],
      default: 'Medium',
    },
    status: {
      type: String,
      enum: ['Received', 'Dispatched', 'En Route', 'On Scene', 'Resolved'],
      default: 'Received',
    },
    assignedResponders: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Responder',
      },
    ],
    assignedVehicles: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Vehicle',
      },
    ],
    notes: { type: String, default: '' },
    resolvedAt: { type: Date },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Incident', incidentSchema);

