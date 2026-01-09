const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema(
  {
    vehicleId: { type: String, required: true, unique: true },
    type: { type: String, required: true },
    service: {
      type: String,
      enum: ['Police', 'Fire', 'Medical', 'Coast Guard'],
      required: true,
    },
    status: {
      type: String,
      enum: ['Available', 'Assigned', 'Maintenance'],
      default: 'Available',
    },
    lastMaintenance: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Vehicle', vehicleSchema);
