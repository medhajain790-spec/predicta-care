const express = require('express');
const Appointment = require('../models/Appointment');
const router = express.Router();

// Create Appointment
router.post('/', async (req, res) => {
  try {
    const { patientName, phone, email, hospital, doctorId, doctorName, specialization, appointmentDate, appointmentTime } = req.body;

    if (!patientName || !phone || !hospital || !doctorId || !appointmentDate || !appointmentTime) {
      return res.status(400).json({ success: false, message: 'Missing required fields' });
    }

    const appointment = new Appointment({
      patientName, phone, email, hospital, doctorId, doctorName, specialization, appointmentDate, appointmentTime
    });
    await appointment.save();
    res.status(201).json({ success: true, appointment });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Get Appointments with Filters
router.get('/', async (req, res) => {
  try {
    const { hospital, status, doctorId } = req.query;
    const filter = {};
    if (hospital) filter.hospital = hospital;
    if (status) filter.status = status;
    if (doctorId) filter.doctorId = doctorId;

    const appointments = await Appointment.find(filter).sort({ appointmentDate: -1 });
    res.json({ success: true, appointments });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Get Appointments by Doctor ID
router.get('/doctor/:doctorId', async (req, res) => {
  try {
    const appointments = await Appointment.find({ doctorId: req.params.doctorId }).sort({ appointmentDate: -1 });
    res.json({ success: true, appointments });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Update Appointment Status
router.patch('/:id', async (req, res) => {
  try {
    const { status } = req.body;
    if (!status) {
      return res.status(400).json({ success: false, message: 'Status required' });
    }
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    res.json({ success: true, appointment });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
