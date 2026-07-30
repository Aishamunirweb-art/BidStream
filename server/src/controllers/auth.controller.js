'use strict';

const authService = require('../services/auth.service');
const { sendSuccess, sendError } = require('../utils/apiResponse');
const env = require('../config/env');

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: env.NODE_ENV() === 'production',
  sameSite: 'lax',
  maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
  path: '/',
};

const SESSION_FLAG_OPTIONS = {
  httpOnly: false, // Accessible by client JS to check if a session exists before making /auth/refresh
  secure: env.NODE_ENV() === 'production',
  sameSite: 'lax',
  maxAge: 30 * 24 * 60 * 60 * 1000,
  path: '/',
};

/**
 * Helper to set cookies on response
 */
function setAuthCookies(res, refreshToken) {
  if (refreshToken) {
    res.cookie('refreshToken', refreshToken, COOKIE_OPTIONS);
    res.cookie('hasSession', 'true', SESSION_FLAG_OPTIONS);
  }
}

/**
 * Helper to clear auth cookies on response
 */
function clearAuthCookies(res) {
  res.clearCookie('refreshToken', { path: '/' });
  res.clearCookie('hasSession', { path: '/' });
}

/**
 * POST /api/auth/register
 */
async function register(req, res) {
  const { name, email, password, role } = req.body;
  const result = await authService.register({ name, email, password, role });
  setAuthCookies(res, result.refreshToken);
  return sendSuccess(res, result, 201);
}

/**
 * POST /api/auth/login
 */
async function login(req, res) {
  const { email, password } = req.body;
  const result = await authService.login({ email, password });
  setAuthCookies(res, result.refreshToken);
  return sendSuccess(res, result);
}

/**
 * POST /api/auth/refresh
 */
async function refresh(req, res) {
  const refreshToken = req.cookies?.refreshToken || req.body?.refreshToken;
  if (!refreshToken) {
    clearAuthCookies(res);
    return sendError(res, 'Refresh token required', 401);
  }
  const result = await authService.refresh(refreshToken);
  if (result.refreshToken) {
    setAuthCookies(res, result.refreshToken);
  } else {
    // Keep hasSession flag active if refresh was successful
    res.cookie('hasSession', 'true', SESSION_FLAG_OPTIONS);
  }
  return sendSuccess(res, result);
}

/**
 * POST /api/auth/logout
 */
async function logout(req, res) {
  clearAuthCookies(res);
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
