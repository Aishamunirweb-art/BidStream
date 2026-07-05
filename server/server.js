'use strict';

// Load environment variables first – before any other module reads process.env
require('dotenv').config();
console.log("Loaded MONGO_URI:", process.env.MONGO_URI);
console.log("Loaded JWT_SECRET:", process.env.JWT_SECRET);

const { validateEnv, PORT, NODE_ENV } = require('./src/config/env');
const { connectDB } = require('./src/config/db');
const logger = require('./src/utils/logger');
const app = require('./src/app');

// Validate all required env vars up-front
validateEnv();

const port = PORT();

async function start() {
  try {
    await connectDB();

    const server = app.listen(port, () => {
      logger.info(`BidStream API running on port ${port} [${NODE_ENV()}]`);
    });

    // ─── Graceful Shutdown ──────────────────────────────────────────────────
    const shutdown = (signal) => {
      logger.info(`${signal} received – shutting down gracefully`);
      server.close(async () => {
        const mongoose = require('mongoose');
        await mongoose.connection.close();
        logger.info('MongoDB connection closed');
        process.exit(0);
      });
    };

    process.on('SIGTERM', () => shutdown('SIGTERM'));
    process.on('SIGINT',  () => shutdown('SIGINT'));

  } catch (err) {
    logger.error(`Failed to start server: ${err.message}`);
    process.exit(1);
  }
}

start();
