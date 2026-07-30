'use strict';

const User = require('../models/User');
const { signAccessToken, signRefreshToken, verifyRefreshToken } = require('../utils/jwt');

/**
 * Register a new user and return tokens.
 */
async function register({ name, email, password, role }) {
  const existing = await User.findOne({ email });
  if (existing) {
    const err = new Error('Email already in use');
    err.statusCode = 409;
    throw err;
  }

  const userRole = (role === 'buyer' || role === 'seller') ? role : 'buyer';
  const user = await User.create({ name, email, password, role: userRole });
  const tokens = generateTokens(user);

  return { user, ...tokens };
}

/**
 * Authenticate a user and return tokens.
 */
async function login({ email, password }) {
  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.comparePassword(password))) {
    const err = new Error('Invalid email or password');
    err.statusCode = 401;
    throw err;
  }

  if (!user.isActive || user.status === 'suspended') {
    const err = new Error('Account is disabled or suspended');
    err.statusCode = 403;
    throw err;
  }

  user.lastLoginAt = new Date();
  await user.save();

  const tokens = generateTokens(user);
  return { user: user.toJSON(), ...tokens };
}

/**
 * Issue a new access token from a valid refresh token.
 */
async function refresh(refreshToken) {
  let payload;
  try {
    payload = verifyRefreshToken(refreshToken);
  } catch {
    const err = new Error('Invalid or expired refresh token');
    err.statusCode = 401;
    throw err;
  }

  const user = await User.findById(payload.id);
  if (!user || !user.isActive) {
    const err = new Error('User not found or inactive');
    err.statusCode = 401;
    throw err;
  }

  const accessToken = signAccessToken({ id: user._id, role: user.role });
  return { accessToken, user: user.toJSON() };
}

/**
 * Return the authenticated user's profile.
 */
async function getProfile(userId) {
  const user = await User.findById(userId);
  if (!user) {
    const err = new Error('User not found');
    err.statusCode = 404;
    throw err;
  }
  return user;
}

// ─── Helpers ────────────────────────────────────────────────────────────────

function generateTokens(user) {
  const payload = { id: user._id, role: user.role };
  return {
    accessToken: signAccessToken(payload),
    refreshToken: signRefreshToken(payload),
  };
}

module.exports = { register, login, refresh, getProfile };
