const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from public folder
app.use(express.static(path.join(__dirname, 'public')));

// MongoDB Connection (Mongoose 9.x - no deprecated options needed)
console.log('🔌 Attempting to connect to MongoDB...');
console.log('📍 MongoDB URI:', process.env.MONGO_URI ? 'Configured ✓' : 'NOT SET ✗');

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB Connected Successfully!');
    console.log('📊 Database: predicta-care');
  })
  .catch(err => {
    console.log('❌ MongoDB Connection Failed!');
    console.log('Error:', err.message);
    console.log('💡 Fix: Check if your IP is whitelisted in MongoDB Atlas');
    console.log('   Go to: https://cloud.mongodb.com/ → Network Access → Add your IP');
  });

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/bookings', require('./routes/bookings'));
app.use('/api/appointments', require('./routes/appointments'));
app.use('/api/hospitals', require('./routes/hospital'));

// Serve index.html for root route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    ok: true, 
    message: 'Server is running',
    timestamp: new Date().toISOString(),
    mongodb: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ success: false, message: err.message });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📁 Static files served from: ${path.join(__dirname, 'public')}`);
});
