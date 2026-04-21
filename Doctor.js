const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
  doctorId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  hospital: { type: String, required: true },
  specialization: { type: String, required: true },
  availableTimes: [{ type: String }],
  password: { type: String, required: true }
});

module.exports = mongoose.model('Doctor', doctorSchema);
