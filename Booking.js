const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  patientName: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String },
  hospital: { type: String, required: true },
  wardType: { type: String, enum: ['General', 'ICU', 'Ventilator'], required: true },
  resourceType: { type: String, enum: ['Bed', 'Oxygen'], required: true },
  oxygenCylinders: { type: Number, default: 0 },
  status: { type: String, enum: ['Pending', 'Confirmed', 'Cancelled'], default: 'Pending' },
  bookedAt: { type: Date, default: Date.now },
  confirmedAt: { type: Date },
  cancelledAt: { type: Date }
});

module.exports = mongoose.model('Booking', bookingSchema);
