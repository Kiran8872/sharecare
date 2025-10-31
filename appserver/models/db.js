// models/db.js
const mongoose = require('mongoose');
require('dotenv').config();

// load models
require('./user.model');
require('./donation.model');
require('./volunteer.model');
require('./contact.model');
// require('./adoption.model'); // if you have this model

// Use the Render env variable if available, else fallback to local
const dbURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/sharecare';

// connect
mongoose.connect(dbURI)
  .then(() => console.log('✅ MongoDB Connected Successfully'))
  .catch(err => console.error('❌ DB Connection Error:', err));
