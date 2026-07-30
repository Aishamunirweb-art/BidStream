'use strict';

const User = require('../models/User');
const Auction = require('../models/Auction');
const Order = require('../models/Order');
const Report = require('../models/Report');

async function getAdminDashboardStats() {
  const [totalUsers, activeAuctions, totalOrders, revenueData, openReports] = await Promise.all([
    User.countDocuments(),
    Auction.countDocuments({ status: { $in: ['live', 'ending_soon', 'active'] } }),
    Order.countDocuments(),
    Order.aggregate([
      { $match: { paymentStatus: 'paid' } },
      { $group: { _id: null, totalRevenue: { $sum: '$amount' } } },
    ]),
    Report.countDocuments({ status: { $in: ['pending', 'under_review'] } }),
  ]);

  const totalRevenue = revenueData[0]?.totalRevenue || 0;

  return {
    totalUsers,
    activeAuctions,
    totalOrders,
    totalRevenue,
    openReports,
  };
}

async function getAdminAnalyticsData() {
  const monthlyRevenue = await Order.aggregate([
    { $match: { paymentStatus: 'paid' } },
    {
      $group: {
        _id: { $month: '$createdAt' },
        revenue: { $sum: '$amount' },
        orders: { $sum: 1 },
      },
    },
    { $sort: { _id: 1 } },
  ]);

  const auctionsByCategory = await Auction.aggregate([
    { $group: { _id: '$categoryName', count: { $sum: 1 } } },
  ]);

  return {
    monthlyRevenue,
    auctionsByCategory,
  };
}

module.exports = {
  getAdminDashboardStats,
  getAdminAnalyticsData,
};
