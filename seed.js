const mongoose = require('mongoose');
const Hospital = require('../models/Hospital');
const Doctor = require('../models/Doctor');
require('dotenv').config();

async function seedDatabase() {
  try {
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB connected!');

    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await Hospital.deleteMany({});
    await Doctor.deleteMany({});

    // Seed Hospitals
    const hospitals = [
      {
        hospitalName: 'AIIMS New Delhi',
        location: 'Ansari Nagar, New Delhi',
        phone: '+91-11-2658-8500',
        beds: {
          general: { available: 450, total: 600 },
          icu: { available: 68, total: 90 },
          ventilator: { available: 42, total: 50 }
        },
        oxygen: {
          liquidOxygen: { available: 150, total: 200 },
          cylinders: { available: 500, total: 800 },
          concentrators: { available: 80, total: 100 }
        }
      },
      {
        hospitalName: 'Apollo Hospital',
        location: 'Sarita Vihar, New Delhi',
        phone: '+91-11-7171-8888',
        beds: {
          general: { available: 280, total: 400 },
          icu: { available: 72, total: 80 },
          ventilator: { available: 38, total: 45 }
        },
        oxygen: {
          liquidOxygen: { available: 120, total: 180 },
          cylinders: { available: 450, total: 700 },
          concentrators: { available: 70, total: 90 }
        }
      },
      {
        hospitalName: 'Fortis Memorial',
        location: 'Sector 44, Gurugram',
        phone: '+91-124-4141-414',
        beds: {
          general: { available: 320, total: 500 },
          icu: { available: 85, total: 90 },
          ventilator: { available: 44, total: 46 }
        },
        oxygen: {
          liquidOxygen: { available: 140, total: 200 },
          cylinders: { available: 520, total: 850 },
          concentrators: { available: 90, total: 120 }
        }
      },
      {
        hospitalName: 'Max Super Speciality',
        location: 'Press Enclave, Saket, New Delhi',
        phone: '+91-11-4141-8888',
        beds: {
          general: { available: 220, total: 350 },
          icu: { available: 30, total: 60 },
          ventilator: { available: 18, total: 40 }
        },
        oxygen: {
          liquidOxygen: { available: 100, total: 150 },
          cylinders: { available: 380, total: 600 },
          concentrators: { available: 60, total: 80 }
        }
      },
      {
        hospitalName: 'Safdarjung Hospital',
        location: 'Ring Road, New Delhi',
        phone: '+91-11-2411-7891',
        beds: {
          general: { available: 688, total: 1000 },
          icu: { available: 20, total: 25 },
          ventilator: { available: 14, total: 20 }
        },
        oxygen: {
          liquidOxygen: { available: 200, total: 300 },
          cylinders: { available: 600, total: 1000 },
          concentrators: { available: 100, total: 150 }
        }
      }
    ];

    await Hospital.insertMany(hospitals);
    console.log(`✅ ${hospitals.length} hospitals seeded`);

    // Seed Doctors
    const doctors = [
      {
        doctorId: 'DOC-1001',
        name: 'Dr. Arjun Sharma',
        hospital: 'AIIMS New Delhi',
        specialization: 'Cardiology',
        availableTimes: ['9:00 AM', '10:00 AM', '2:00 PM', '3:00 PM'],
        password: 'doc1001pass'
      },
      {
        doctorId: 'DOC-1002',
        name: 'Dr. Priya Nair',
        hospital: 'Apollo Hospital',
        specialization: 'Neurology',
        availableTimes: ['9:30 AM', '11:00 AM', '2:30 PM', '4:00 PM'],
        password: 'doc1002pass'
      },
      {
        doctorId: 'DOC-1003',
        name: 'Dr. Rahul Mehta',
        hospital: 'Fortis Memorial',
        specialization: 'Orthopedics',
        availableTimes: ['10:00 AM', '12:00 PM', '3:00 PM', '5:00 PM'],
        password: 'doc1003pass'
      },
      {
        doctorId: 'DOC-1004',
        name: 'Dr. Ananya Singh',
        hospital: 'Max Super Speciality',
        specialization: 'Pediatrics',
        availableTimes: ['9:00 AM', '11:00 AM', '2:00 PM', '4:30 PM'],
        password: 'doc1004pass'
      },
      {
        doctorId: 'DOC-1005',
        name: 'Dr. Vikram Patel',
        hospital: 'Safdarjung Hospital',
        specialization: 'General Medicine',
        availableTimes: ['8:00 AM', '10:00 AM', '1:00 PM', '3:00 PM'],
        password: 'doc1005pass'
      },
      {
        doctorId: 'DOC-1006',
        name: 'Dr. Sarah Ahmed',
        hospital: 'AIIMS New Delhi',
        specialization: 'Emergency',
        availableTimes: ['24/7 Available'],
        password: 'doc1006pass'
      }
    ];

    await Doctor.insertMany(doctors);
    console.log(`✅ ${doctors.length} doctors seeded`);

    console.log('\n' + '='.repeat(60));
    console.log('✅ DATABASE SEEDED SUCCESSFULLY!');
    console.log('='.repeat(60));
    console.log('\n🔐 ADMIN LOGIN CREDENTIALS:');
    console.log('   Username: admin');
    console.log('   Password: admin123');
    console.log('\n👨‍⚕️ DOCTOR LOGIN CREDENTIALS:');
    doctors.forEach(doc => {
      console.log(`   ${doc.doctorId} | ${doc.name} | Password: ${doc.password}`);
    });
    console.log('\n' + '='.repeat(60));

    process.exit(0);
  } catch (err) {
    console.error('❌ Seeding error:', err.message);
    process.exit(1);
  }
}

seedDatabase();
