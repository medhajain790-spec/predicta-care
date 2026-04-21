const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const Doctor = require('../models/Doctor');

// Doctor Login
router.post('/doctor-login', async (req, res) => {
  try {
    const { doctorId, password } = req.body;

    if (!doctorId || !password) {
      return res.status(400).json({ 
        success: false, 
        message: 'Doctor ID and password required' 
      });
    }

    const doctor = await Doctor.findOne({ doctorId });

    if (!doctor) {
      return res.status(401).json({ 
        success: false, 
        message: 'Doctor not found' 
      });
    }

    if (doctor.password !== password) {
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid password' 
      });
    }

    const token = jwt.sign(
      { 
        doctorId: doctor.doctorId, 
        name: doctor.name,
        role: 'doctor'
      }, 
      process.env.JWT_SECRET || 'your_secret_key', 
      { expiresIn: '8h' }
    );

    res.json({ 
      success: true, 
      message: 'Login successful',
      token, 
      doctor: { 
        doctorId: doctor.doctorId, 
        name: doctor.name, 
        hospital: doctor.hospital, 
        specialization: doctor.specialization 
      } 
    });
  } catch (err) {
    console.error('Doctor login error:', err);
    res.status(500).json({ 
      success: false, 
      message: err.message || 'Internal server error' 
    });
  }
});

// Admin Login
router.post('/admin-login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ 
        success: false, 
        message: 'Username and password required' 
      });
    }

    const admins = {
      'ashwini@gmail.com': 'Ashwini2025',
      'artemis@gmail.com': 'Artemis2025',
      'nicdelhi@gmail.com': 'Gunupur2025',
      'admin': 'admin123'
    };

    if (admins[username] === password) {
      const token = jwt.sign(
        { 
          username, 
          role: 'admin' 
        }, 
        process.env.JWT_SECRET || 'your_secret_key', 
        { expiresIn: '8h' }
      );

      res.json({ 
        success: true, 
        message: 'Admin login successful',
        token,
        admin: {
          username,
          role: 'admin'
        }
      });
    } else {
      res.status(401).json({ 
        success: false, 
        message: 'Invalid credentials' 
      });
    }
  } catch (err) {
    console.error('Admin login error:', err);
    res.status(500).json({ 
      success: false, 
      message: err.message || 'Internal server error' 
    });
  }
});

// Get All Doctors
router.get('/doctors', async (req, res) => {
  try {
    const doctors = await Doctor.find({}, 'doctorId name hospital specialization availableTimes');
    res.json({ 
      success: true, 
      doctors 
    });
  } catch (err) {
    console.error('Get doctors error:', err);
    res.status(500).json({ 
      success: false, 
      message: err.message 
    });
  }
});

module.exports = router;
