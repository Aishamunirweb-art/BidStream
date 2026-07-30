'use strict';

const { Router } = require('express');
const { body } = require('express-validator');
const auctionController = require('../controllers/auction.controller');
const validate = require('../middleware/validate');
const { authenticate, authorize } = require('../middleware/authenticate');

const router = Router();

// Public routes
router.get('/', auctionController.getAuctions);
router.get('/featured', auctionController.getFeaturedAuctions);

// Seller endpoints
router.get('/seller/mine', authenticate, authorize('seller', 'admin'), auctionController.getMySellerAuctions);
router.get('/seller/analytics', authenticate, authorize('seller', 'admin'), auctionController.getSellerAnalytics);

// Single auction details (must be after /seller/*)
router.get('/:id', auctionController.getAuctionById);

// Seller/Admin create, update, delete
router.post(
  '/',
  authenticate,
  authorize('seller', 'admin'),
  [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('description').trim().notEmpty().withMessage('Description is required'),
    body('startingPrice').isFloat({ min: 0 }).withMessage('Valid starting price is required'),
    body('category').notEmpty().withMessage('Category is required'),
  ],
  validate,
  auctionController.createAuction
);

router.patch('/:id', authenticate, authorize('seller', 'admin'), auctionController.updateAuction);
router.delete('/:id', authenticate, authorize('seller', 'admin'), auctionController.deleteAuction);

module.exports = router;
