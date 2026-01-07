const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ['Admin', 'Dispatcher', 'Responder', 'Citizen', 'Supervisor'],
      default: 'Responder',
    },
    dept: { type: String, default: 'General' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
