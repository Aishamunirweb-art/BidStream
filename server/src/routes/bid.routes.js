'use strict';

const { Router } = require('express');
const { body } = require('express-validator');
const bidController = require('../controllers/bid.controller');
const validate = require('../middleware/validate');
const { authenticate } = require('../middleware/authenticate');
const rateLimit = require('express-rate-limit');

const router = Router();

// Bid-specific rate limiter
const bidLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 30, // limit each IP to 30 requests per window
  message: { success: false, message: 'Too many bid requests, please slow down.' },
});

router.post(
  '/',
  authenticate,
  bidLimiter,
  [
    body('auctionId').notEmpty().withMessage('Auction ID is required'),
    body('amount').isFloat({ min: 1 }).withMessage('Valid bid amount is required'),
  ],
  validate,
  bidController.placeBid
);

router.get('/mine', authenticate, bidController.getMyBids);
router.get('/auctions/:auctionId/bids', bidController.getAuctionBids);

module.exports = router;
