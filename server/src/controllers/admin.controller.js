'use strict';

const adminService = require('../services/admin.service');
const { sendSuccess } = require('../utils/apiResponse');

async function getDashboardStats(_req, res) {
  const stats = await adminService.getAdminDashboardStats();
  return sendSuccess(res, { stats });
}

async function getAnalyticsData(_req, res) {
  const analytics = await adminService.getAdminAnalyticsData();
  return sendSuccess(res, { analytics });
}

module.exports = {
  getDashboardStats,
  getAnalyticsData,
};
