const mongoose = require('mongoose');

const hospitalSchema = new mongoose.Schema({
  hospitalName: { type: String, required: true, unique: true },
  location: { type: String, required: true },
  phone: { type: String },

  // Bed Availability
  beds: {
    general: {
      available: { type: Number, default: 0 },
      total: { type: Number, default: 0 }
    },
    icu: {
      available: { type: Number, default: 0 },
      total: { type: Number, default: 0 }
    },
    ventilator: {
      available: { type: Number, default: 0 },
      total: { type: Number, default: 0 }
    }
  },

  // Oxygen Availability
  oxygen: {
    liquidOxygen: {
      available: { type: Number, default: 0 },
      total: { type: Number, default: 0 }
    },
    cylinders: {
      available: { type: Number, default: 0 },
      total: { type: Number, default: 0 }
    },
    concentrators: {
      available: { type: Number, default: 0 },
      total: { type: Number, default: 0 }
    }
  },

  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Hospital', hospitalSchema);
