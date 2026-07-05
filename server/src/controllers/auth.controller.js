'use strict';

const authService = require('../services/auth.service');
const { sendSuccess, sendError } = require('../utils/apiResponse');

/**
 * POST /api/auth/register
 */
async function register(req, res) {
  const { name, email, password } = req.body;
  const result = await authService.register({ name, email, password });
  return sendSuccess(res, result, 201);
}

/**
 * POST /api/auth/login
 */
async function login(req, res) {
  const { email, password } = req.body;
  const result = await authService.login({ email, password });
  return sendSuccess(res, result);
}

/**
 * POST /api/auth/refresh
 */
async function refresh(req, res) {
  const { refreshToken } = req.body;
  if (!refreshToken) return sendError(res, 'Refresh token required', 400);
  const result = await authService.refresh(refreshToken);
  return sendSuccess(res, result);
}

/**
 * POST /api/auth/logout
 */
async function logout(req, res) {
  // Stateless JWT – client discards tokens.
  // Add token-blocklist logic here when needed.
  return sendSuccess(res, { message: 'Logged out successfully' });
}

/**
 * GET /api/auth/me
 */
async function me(req, res) {
  const user = await authService.getProfile(req.user.id);
  return sendSuccess(res, { user });
}

module.exports = { register, login, refresh, logout, me };
