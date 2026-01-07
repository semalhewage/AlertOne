const mongoose = require('mongoose');

const logSchema = new mongoose.Schema({
  action: {
    type: String,
    required: true,
    enum: [
      'Incident Created',
      'Incident Updated',
      'Status Update',
      'Responder Assigned',
      'User Login',
      'User Logout',
      'User Created',
      'User Updated',
      'User Deleted',
      'Vehicle Created',
      'Vehicle Updated',
      'Vehicle Deleted',
      'Auto-Dispatch',
      'Connection Lost',
      'Reconnected',
      'Backup',
      'System Alert',
      'Message Sent',
      'Other'
    ]
  },
  severity: {
    type: String,
    required: true,
    enum: ['Info', 'Success', 'Warning', 'Critical'],
    default: 'Info'
  },
  user: {
    type: String,
    required: true,
    default: 'System'
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: false
  },
  details: {
    type: String,
    required: true
  },
  targetEntity: {
    type: String,
    required: false
  },
  targetEntityId: {
    type: mongoose.Schema.Types.ObjectId,
    required: false
  },
  ipAddress: {
    type: String,
    required: false
  },
  metadata: {
    type: mongoose.Schema.Types.Mixed,
    required: false
  }
}, { timestamps: true });


logSchema.index({ createdAt: -1 });
logSchema.index({ severity: 1, createdAt: -1 });
logSchema.index({ action: 1, createdAt: -1 });

module.exports = mongoose.model('Log', logSchema);
