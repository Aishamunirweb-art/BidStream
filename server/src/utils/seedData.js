'use strict';

const Category = require('../models/Category');
const User = require('../models/User');
const logger = require('./logger');

const DEFAULT_CATEGORIES = [
  { name: 'Electronics & Tech', gradient: 'from-blue-600 via-indigo-500 to-cyan-400' },
  { name: 'Collectibles & Art',  gradient: 'from-purple-600 via-pink-500 to-rose-400' },
  { name: 'Jewelry & Watches',   gradient: 'from-amber-500 via-yellow-400 to-orange-500' },
  { name: 'Fashion & Luxury',    gradient: 'from-emerald-500 via-teal-400 to-cyan-500' },
  { name: 'Home & Antiques',     gradient: 'from-amber-700 via-yellow-600 to-amber-500' },
  { name: 'Vehicles & Motors',   gradient: 'from-red-600 via-rose-500 to-orange-500' },
];

async function seedInitialData() {
  try {
    const categoryCount = await Category.countDocuments();
    if (categoryCount === 0) {
      logger.info('Seeding default categories...');
      for (const cat of DEFAULT_CATEGORIES) {
        const slug = cat.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
        await Category.create({
          name: cat.name,
          slug,
          gradient: cat.gradient,
        });
      }
      logger.info('Default categories seeded successfully.');
    }

    const adminEmail = process.env.SEED_ADMIN_EMAIL || process.env.ADMIN_EMAIL || 'aisha.munir.web@gmail.com';
    const adminPassword = process.env.SEED_ADMIN_PASSWORD || process.env.ADMIN_PASSWORD || 'Asdf7899.?';
    const adminName = process.env.SEED_ADMIN_NAME || process.env.ADMIN_NAME || 'Aisha Munir';

    let admin = await User.findOne({ email: adminEmail }).select('+password');
    if (!admin) {
      logger.info(`Seeding default admin user (${adminEmail})...`);
      await User.create({
        name: adminName,
        email: adminEmail,
        password: adminPassword,
        role: 'admin',
        status: 'active',
        isActive: true,
        isVerified: true,
      });
      logger.info('Default admin user seeded successfully.');
    } else {
      admin.name = adminName;
      admin.role = 'admin';
      admin.status = 'active';
      admin.isActive = true;
      admin.isVerified = true;
      admin.password = adminPassword;
      await admin.save();
      logger.info('Admin user credentials and role verified/updated successfully.');
    }
  } catch (err) {
    logger.error(`Error seeding initial data: ${err.message}`);
  }
}

module.exports = { seedInitialData };
