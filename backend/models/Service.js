const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    icon: { type: String, default: 'Siren' },
    color: { type: String, default: 'blue' },
    description: { type: String, required: true },
    active: { type: Boolean, default: true },
    activeUnits: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Service', serviceSchema);
