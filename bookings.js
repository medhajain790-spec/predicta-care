const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Hospital = require('../models/Hospital');

// Get booking statistics for all hospitals
router.get('/stats/all', async (req, res) => {
  try {
    const hospitalStats = await Booking.aggregate([
      {
        $group: {
          _id: '$hospital',
          totalBookings: { $sum: 1 },
          beds: { $sum: { $cond: [{ $eq: ['$resourceType', 'Bed'] }, 1, 0] } },
          oxygen: { $sum: { $cond: [{ $eq: ['$resourceType', 'Oxygen'] }, 1, 0] } },
          pending: { $sum: { $cond: [{ $eq: ['$status', 'Pending'] }, 1, 0] } },
          confirmed: { $sum: { $cond: [{ $eq: ['$status', 'Confirmed'] }, 1, 0] } },
          cancelled: { $sum: { $cond: [{ $eq: ['$status', 'Cancelled'] }, 1, 0] } }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    res.json({ success: true, hospitalStats });
  } catch (err) {
    console.error('Stats error:', err);
    res.status(500).json({ success: false, message: err.message });
  }
});

// Create a new booking
router.post('/', async (req, res) => {
  try {
    const { patientName, phone, hospital, resourceType, wardType, oxygenCylinders } = req.body;

    if (!patientName || !phone || !hospital || !resourceType) {
      return res.status(400).json({ 
        success: false, 
        message: 'Missing required fields: patientName, phone, hospital, resourceType' 
      });
    }

    const hospitalDoc = await Hospital.findOne({ hospitalName: hospital });
    if (!hospitalDoc) {
      return res.status(404).json({ 
        success: false, 
        message: `Hospital "${hospital}" not found` 
      });
    }

    if (resourceType === 'Bed') {
      if (!wardType) {
        return res.status(400).json({ 
          success: false, 
          message: 'Ward type required for bed booking' 
        });
      }

      const wardKey = wardType.toLowerCase();
      const availableBeds = hospitalDoc.beds[wardKey]?.available || 0;

      if (availableBeds <= 0) {
        return res.status(400).json({ 
          success: false, 
          message: `No ${wardType} beds available at ${hospital}` 
        });
      }
    } else if (resourceType === 'Oxygen') {
      const availableCylinders = hospitalDoc.oxygen.cylinders?.available || 0;
      const cylindersNeeded = oxygenCylinders || 1;

      if (availableCylinders < cylindersNeeded) {
        return res.status(400).json({ 
          success: false, 
          message: `Only ${availableCylinders} cylinders available` 
        });
      }
    }

    const booking = new Booking(req.body);
    await booking.save();

    // Deduct from availability
    if (resourceType === 'Bed') {
      const wardKey = wardType.toLowerCase();
      await Hospital.findOneAndUpdate(
        { hospitalName: hospital },
        { $inc: { [`beds.${wardKey}.available`]: -1 } }
      );
    } else if (resourceType === 'Oxygen') {
      await Hospital.findOneAndUpdate(
        { hospitalName: hospital },
        { $inc: { 'oxygen.cylinders.available': -(oxygenCylinders || 1) } }
      );
    }

    res.status(201).json({ 
      success: true, 
      message: `${resourceType} booking confirmed!`, 
      booking 
    });
  } catch (err) {
    console.error('Booking creation error:', err);
    res.status(400).json({ success: false, message: err.message });
  }
});

// Get all bookings
router.get('/', async (req, res) => {
  try {
    const { hospital, resourceType, status } = req.query;
    let filter = {};

    if (hospital) filter.hospital = hospital;
    if (resourceType) filter.resourceType = resourceType;
    if (status) filter.status = status;

    const bookings = await Booking.find(filter).sort({ bookedAt: -1 });

    res.json({ success: true, bookings, count: bookings.length });
  } catch (err) {
    console.error('Get bookings error:', err);
    res.status(500).json({ success: false, message: err.message });
  }
});

// Update booking status
router.patch('/:id', async (req, res) => {
  try {
    const { status } = req.body;

    if (!['Pending', 'Confirmed', 'Cancelled'].includes(status)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid status' 
      });
    }

    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    const oldStatus = booking.status;
    booking.status = status;
    if (status === 'Confirmed') booking.confirmedAt = new Date();
    if (status === 'Cancelled') booking.cancelledAt = new Date();

    await booking.save();

    // Release resources if cancelling
    if (oldStatus === 'Confirmed' && status === 'Cancelled') {
      if (booking.resourceType === 'Bed') {
        const wardKey = booking.wardType.toLowerCase();
        await Hospital.findOneAndUpdate(
          { hospitalName: booking.hospital },
          { $inc: { [`beds.${wardKey}.available`]: 1 } }
        );
      } else if (booking.resourceType === 'Oxygen') {
        await Hospital.findOneAndUpdate(
          { hospitalName: booking.hospital },
          { $inc: { 'oxygen.cylinders.available': (booking.oxygenCylinders || 1) } }
        );
      }
    }

    res.json({ success: true, message: 'Booking status updated', booking });
  } catch (err) {
    console.error('Update booking error:', err);
    res.status(400).json({ success: false, message: err.message });
  }
});

module.exports = router;
