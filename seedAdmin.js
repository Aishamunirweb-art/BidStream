'use strict';

try {
  require('dotenv').config();
} catch (e) {
  // dotenv not available
}

const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true, select: false },
    role: { type: String, enum: ['buyer', 'seller', 'admin'], default: 'buyer' },
    avatar: { type: String, default: '' },
    phone: { type: String, default: '' },
    address: { type: String, default: '' },
    bio: { type: String, default: '' },
    businessName: { type: String, default: '' },
    businessInfo: { type: String, default: '' },
    isVerified: { type: Boolean, default: true },
    status: { type: String, enum: ['active', 'pending', 'suspended'], default: 'active' },
    isActive: { type: Boolean, default: true },
    lastLoginAt: { type: Date },
  },
  { timestamps: true }
);

const bcrypt = require('bcryptjs');
UserSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

const User = mongoose.models.User || mongoose.model('User', UserSchema);

async function runSeed() {
  const mongoUri = process.env.MONGO_URI || '';
  const allowInMemory = process.env.ALLOW_IN_MEMORY_DB === 'true';
  const email = process.env.SEED_ADMIN_EMAIL || process.env.ADMIN_EMAIL || 'aisha.munir.web@gmail.com';
  const password = process.env.SEED_ADMIN_PASSWORD || process.env.ADMIN_PASSWORD || 'Asdf7899.?';
  const name = process.env.SEED_ADMIN_NAME || process.env.ADMIN_NAME || 'Aisha Munir';

  if (mongoUri) {
    const sanitizedUri = mongoUri.replace(/:([^@]+)@/, ':****@');
    console.log(`[SeedAdmin] Connecting to MongoDB at ${sanitizedUri}...`);
    try {
      await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 5000 });
      console.log('[SeedAdmin] Connected to primary MongoDB successfully.');
    } catch (err) {
      if (!allowInMemory) {
        console.error(`[SeedAdmin] Connection failed for MONGO_URI: ${err.message}`);
        process.exit(1);
      }
      console.warn(`[SeedAdmin] MONGO_URI failed (${err.message}). Falling back to MongoMemoryServer...`);
      const { MongoMemoryServer } = require('mongodb-memory-server');
      const mongoServer = await MongoMemoryServer.create();
      await mongoose.connect(mongoServer.getUri());
    }
  } else if (allowInMemory) {
    console.log('[SeedAdmin] MONGO_URI not set. Using MongoMemoryServer (ALLOW_IN_MEMORY_DB=true)...');
    const { MongoMemoryServer } = require('mongodb-memory-server');
    const mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());
  } else {
    console.error('[SeedAdmin] Error: MONGO_URI is not set and ALLOW_IN_MEMORY_DB is not true.');
    process.exit(1);
  }

  try {
    let admin = await User.findOne({ email }).select('+password');
    if (admin) {
      console.log(`[SeedAdmin] Existing user found for ${email}. Updating role to admin and setting credentials...`);
      admin.name = name;
      admin.role = 'admin';
      admin.status = 'active';
      admin.isActive = true;
      admin.isVerified = true;
      admin.password = password;
      await admin.save();
      console.log(`[SeedAdmin] Admin account ${email} updated successfully.`);
    } else {
      console.log(`[SeedAdmin] Creating new admin account for ${email}...`);
      admin = await User.create({
        name,
        email,
        password,
        role: 'admin',
        status: 'active',
        isActive: true,
        isVerified: true,
      });
      console.log(`[SeedAdmin] Admin account ${email} created successfully.`);
    }

    await mongoose.disconnect();
    console.log('[SeedAdmin] Disconnected from MongoDB.');
    process.exit(0);
  } catch (err) {
    console.error(`[SeedAdmin] Error seeding admin user: ${err.message}`);
    process.exit(1);
  }
}

runSeed();
