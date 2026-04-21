const mongoose = require('mongoose');
const Doctor = require('../models/Doctor');
const Hospital = require('../models/Hospital');
require('dotenv').config();

const seedDatabase = async () => {
  try {
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB connected!');

    // Clear existing data
    await Doctor.deleteMany({});
    await Hospital.deleteMany({});
    console.log('🗑️ Cleared existing data');

    // Seed Hospitals
    const hospitals = [
      {
        hospitalName: 'AIIMS New Delhi',
        location: 'Ansari Nagar, New Delhi - 110029',
        phone: '+91-11-2659-3676',
        beds: { general: { available: 1240, total: 1800 }, icu: { available: 68, total: 90 }, ventilator: { available: 42, total: 50 } },
        oxygen: { liquidOxygen: { available: 8000, total: 12000 }, cylinders: { available: 400, total: 600 }, concentrators: { available: 60, total: 100 } }
      },
      {
        hospitalName: 'Apollo Hospital',
        location: 'Sarita Vihar, New Delhi - 110076',
        phone: '+91-11-4751-1111',
        beds: { general: { available: 890, total: 1000 }, icu: { available: 72, total: 80 }, ventilator: { available: 38, total: 45 } },
        oxygen: { liquidOxygen: { available: 6500, total: 10000 }, cylinders: { available: 350, total: 500 }, concentrators: { available: 50, total: 90 } }
      },
      {
        hospitalName: 'Fortis Memorial',
        location: 'Sector 44, Gurugram - 122001',
        phone: '+91-124-4611-111',
        beds: { general: { available: 1100, total: 1200 }, icu: { available: 85, total: 90 }, ventilator: { available: 44, total: 46 } },
        oxygen: { liquidOxygen: { available: 5500, total: 9000 }, cylinders: { available: 300, total: 450 }, concentrators: { available: 40, total: 80 } }
      },
      {
        hospitalName: 'Max Super Speciality',
        location: 'Press Enclave, Saket, New Delhi - 110017',
        phone: '+91-11-4141-1111',
        beds: { general: { available: 780, total: 1000 }, icu: { available: 30, total: 60 }, ventilator: { available: 18, total: 40 } },
        oxygen: { liquidOxygen: { available: 4000, total: 8000 }, cylinders: { available: 250, total: 400 }, concentrators: { available: 35, total: 70 } }
      },
      {
        hospitalName: 'Safdarjung Hospital',
        location: 'Ring Road, New Delhi - 110029',
        phone: '+91-11-2610-6060',
        beds: { general: { available: 930, total: 1618 }, icu: { available: 20, total: 25 }, ventilator: { available: 14, total: 20 } },
        oxygen: { liquidOxygen: { available: 5000, total: 9000 }, cylinders: { available: 280, total: 420 }, concentrators: { available: 30, total: 50 } }
      }
    ];

    await Hospital.insertMany(hospitals);
    console.log(`✅ ${hospitals.length} hospitals seeded`);

    // Seed Doctors
    const doctors = [
      { doctorId: 'DOC-1001', name: 'Dr. Arjun Sharma', hospital: 'AIIMS New Delhi', specialization: 'Cardiology', availableTimes: ['9:00 AM', '10:00 AM', '11:00 AM', '2:00 PM', '3:00 PM', '4:00 PM'], password: 'doc1001@secure' },
      { doctorId: 'DOC-1002', name: 'Dr. Priya Nair', hospital: 'Apollo Hospital', specialization: 'Neurology', availableTimes: ['9:30 AM', '10:30 AM', '11:30 AM', '2:30 PM', '3:30 PM', '4:30 PM'], password: 'doc1002@secure' },
      { doctorId: 'DOC-1003', name: 'Dr. Rahul Mehta', hospital: 'Fortis Memorial', specialization: 'Orthopedics', availableTimes: ['8:00 AM', '9:00 AM', '10:00 AM', '1:00 PM', '2:00 PM', '3:00 PM'], password: 'doc1003@secure' },
      { doctorId: 'DOC-1004', name: 'Dr. Ananya Singh', hospital: 'Max Super Speciality', specialization: 'Pediatrics', availableTimes: ['9:00 AM', '10:00 AM', '11:00 AM', '2:00 PM', '3:00 PM', '4:00 PM'], password: 'doc1004@secure' },
      { doctorId: 'DOC-1005', name: 'Dr. Vikram Patel', hospital: 'Safdarjung Hospital', specialization: 'General Medicine', availableTimes: ['8:30 AM', '9:30 AM', '10:30 AM', '2:00 PM', '3:00 PM', '4:00 PM'], password: 'doc1005@secure' }
    ];

    await Doctor.insertMany(doctors);
    console.log(`✅ ${doctors.length} doctors seeded`);

    console.log('\n' + '='.repeat(60));
    console.log('🔐 DOCTOR LOGIN CREDENTIALS');
    console.log('='.repeat(60));
    doctors.forEach(doc => {
      console.log(`\nDoctor ID: ${doc.doctorId}`);
      console.log(`Name: ${doc.name}`);
      console.log(`Password: ${doc.password}`);
    });

    console.log('\n' + '='.repeat(60));
    console.log('✅ DATABASE SEEDED SUCCESSFULLY!');
    console.log('='.repeat(60));

    process.exit(0);
  } catch (err) {
    console.error('❌ Error seeding database:', err.message);
    process.exit(1);
  }
};

seedDatabase();
