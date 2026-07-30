'use strict';

const { Router } = require('express');
const authRoutes = require('./auth.routes');
const userRoutes = require('./user.routes');
const categoryRoutes = require('./category.routes');
const auctionRoutes = require('./auction.routes');
const bidRoutes = require('./bid.routes');
const watchlistRoutes = require('./watchlist.routes');
const orderRoutes = require('./order.routes');
const messageRoutes = require('./message.routes');
const notificationRoutes = require('./notification.routes');
const reportRoutes = require('./report.routes');
const disputeRoutes = require('./dispute.routes');
const adminRoutes = require('./admin.routes');
const uploadRoutes = require('./upload.routes');

const router = Router();

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/categories', categoryRoutes);
router.use('/auctions', auctionRoutes);
router.use('/bids', bidRoutes);
router.use('/watchlist', watchlistRoutes);
router.use('/orders', orderRoutes);
router.use('/conversations', messageRoutes);
router.use('/notifications', notificationRoutes);
router.use('/reports', reportRoutes);
router.use('/disputes', disputeRoutes);
router.use('/admin', adminRoutes);
router.use('/upload', uploadRoutes);

// Health-check endpoint
router.get('/health', (_req, res) => {
  res.json({ success: true, message: 'BidStream API is running' });
});

module.exports = router;
