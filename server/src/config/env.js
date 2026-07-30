'use strict';

/**
 * env.js – loads and validates required environment variables.
 * Call this once, early in the process lifecycle (before any other imports
 * that depend on process.env).
 */

const required = [
  'MONGO_URI',
  'JWT_SECRET',
  'JWT_REFRESH_SECRET',
];

function validateEnv() {
  const missing = required.filter((key) => !process.env[key]);
  if (missing.length > 0) {
    console.warn(
      `[AI Studio] Missing environment variables: ${missing.join(', ')}. Using default fallbacks.`
    );
  }
}

module.exports = {
  validateEnv,

  // Centralised env accessors – avoids scattering process.env throughout the app
  PORT: () => parseInt(process.env.PORT, 10) || 3000,
  NODE_ENV: () => process.env.NODE_ENV || 'development',
  MONGO_URI: () => process.env.MONGO_URI || '',
  ALLOW_IN_MEMORY_DB: () => process.env.ALLOW_IN_MEMORY_DB === 'true',
  JWT_SECRET: () => process.env.JWT_SECRET || 'dev_jwt_secret_key_bidstream_2026',
  JWT_EXPIRES_IN: () => process.env.JWT_EXPIRES_IN || '7d',
  JWT_REFRESH_SECRET: () => process.env.JWT_REFRESH_SECRET || 'dev_jwt_refresh_secret_key_bidstream_2026',
  JWT_REFRESH_EXPIRES_IN: () => process.env.JWT_REFRESH_EXPIRES_IN || '30d',
  CORS_ORIGIN: () =>
    (process.env.CORS_ORIGIN || '*').split(',').map((o) => o.trim()),
};
