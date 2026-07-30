'use strict';

const mongoose = require('mongoose');
const env = require('./env');
const logger = require('../utils/logger');
const { seedInitialData } = require('../utils/seedData');

/**
 * connectDB – establishes a Mongoose connection to MongoDB.
 * Enforces explicit connection requirements to prevent silent in-memory fallback in production.
 */
async function connectDB() {
  const uri = env.MONGO_URI();
  const allowInMemory = env.ALLOW_IN_MEMORY_DB();

  mongoose.connection.on('connected', () =>
    logger.info('MongoDB connected successfully')
  );
  mongoose.connection.on('disconnected', () =>
    logger.warn('MongoDB disconnected')
  );
  mongoose.connection.on('error', (err) =>
    logger.error(`MongoDB connection error: ${err.message}`)
  );

  // 1. If MONGO_URI is set (production or custom database)
  if (uri) {
    try {
      const sanitizedUri = uri.replace(/:([^@]+)@/, ':****@');
      logger.info(`Connecting to primary MongoDB instance (${sanitizedUri})...`);
      await mongoose.connect(uri, {
        serverSelectionTimeoutMS: 5000,
      });
      await seedInitialData();
      return;
    } catch (err) {
      logger.error(`[FATAL] Primary MongoDB connection failed for MONGO_URI: ${err.message}`);
      logger.error('Possible causes: Incorrect MONGO_URI, invalid credentials, or Render egress IP not in MongoDB Atlas Network Access allowlist (0.0.0.0/0).');

      if (!allowInMemory) {
        throw new Error(`MongoDB connection failed and ALLOW_IN_MEMORY_DB is not enabled: ${err.message}`);
      }

      logger.warn('ALLOW_IN_MEMORY_DB=true is enabled. Falling back to MongoMemoryServer for development...');
    }
  } else if (!allowInMemory) {
    // 2. MONGO_URI is not set and ALLOW_IN_MEMORY_DB is not true
    const errorMsg = '[FATAL] MONGO_URI environment variable is not defined, and ALLOW_IN_MEMORY_DB is not set to "true". Please configure MONGO_URI in your environment settings.';
    logger.error(errorMsg);
    throw new Error(errorMsg);
  }

  // 3. Fallback to MongoMemoryServer (only when ALLOW_IN_MEMORY_DB is true)
  try {
    const { MongoMemoryServer } = require('mongodb-memory-server');
    logger.info('Starting MongoMemoryServer...');
    const mongoServer = await MongoMemoryServer.create();
    const memUri = mongoServer.getUri();
    await mongoose.connect(memUri);
    logger.info(`In-memory MongoDB started and connected at ${memUri}`);
    await seedInitialData();
  } catch (memErr) {
    logger.error(`Failed to start MongoMemoryServer: ${memErr.message}`);
    throw memErr;
  }
}

module.exports = { connectDB };
