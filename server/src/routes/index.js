'use strict';

const { Router } = require('express');
const authRoutes = require('./auth.routes');

const router = Router();

/**
 * Mount versioned API routes.
 * Additional resource routers (bids, auctions, users, etc.) will be added here.
 */
router.use('/auth', authRoutes);

// Health-check endpoint
router.get('/health', (_req, res) => {
  res.json({ success: true, message: 'BidStream API is running' });
});

module.exports = router;
