const express = require('express');
const router = express.Router();
const Hospital = require('../models/Hospital');
const Booking = require('../models/Booking');

// Get all hospitals with availability
router.get('/availability', async (req, res) => {
  try {
    const hospitals = await Hospital.find();
    res.json({ success: true, hospitals });
  } catch (err) {
    console.error('Get all hospitals error:', err);
    res.status(500).json({ success: false, message: err.message });
  }
});

// Get specific hospital availability
router.get('/:hospitalName/availability', async (req, res) => {
  try {
    const hospitalName = decodeURIComponent(req.params.hospitalName);
    const hospital = await Hospital.findOne({ hospitalName });

    if (!hospital) {
      return res.status(404).json({ 
        success: false, 
        message: `Hospital "${hospitalName}" not found` 
      });
    }

    res.json({ success: true, hospital });
  } catch (err) {
    console.error('Get hospital availability error:', err);
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
