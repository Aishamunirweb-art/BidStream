'use strict';

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '../../.env') });

const User = require('../models/User');

const MONGO_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/bidstream';
const ADMIN_EMAIL = process.env.SEED_ADMIN_EMAIL || 'aisha.munir.web@gmail.com';
const ADMIN_PASSWORD = process.env.SEED_ADMIN_PASSWORD || 'Asdf7899.?';

async function seedAdmin() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB connected.');

    let admin = await User.findOne({ email: ADMIN_EMAIL.toLowerCase() }).select('+password');

    if (admin) {
      console.log(`Admin user ${ADMIN_EMAIL} exists. Updating credentials and role...`);
      admin.role = 'admin';
      admin.name = 'Aisha Munir (Admin)';
      admin.password = ADMIN_PASSWORD; // Will be hashed by pre('save') hook
      admin.status = 'active';
      admin.isActive = true;
      await admin.save();
      console.log(`Admin user ${ADMIN_EMAIL} successfully updated.`);
    } else {
      console.log(`Creating admin user ${ADMIN_EMAIL}...`);
      admin = new User({
        name: 'Aisha Munir (Admin)',
        email: ADMIN_EMAIL,
        password: ADMIN_PASSWORD,
        role: 'admin',
        status: 'active',
        isActive: true,
      });
      await admin.save();
      console.log(`Admin user ${ADMIN_EMAIL} successfully created.`);
    }

    await mongoose.disconnect();
    console.log('Disconnected from MongoDB.');
    process.exit(0);
  } catch (err) {
    console.error('Error seeding admin user:', err);
    process.exit(1);
  }
}

seedAdmin();
