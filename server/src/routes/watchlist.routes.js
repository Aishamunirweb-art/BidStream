'use strict';

const { Router } = require('express');
const watchlistController = require('../controllers/watchlist.controller');
const { authenticate } = require('../middleware/authenticate');

const router = Router();

router.use(authenticate);

router.get('/', watchlistController.getWatchlist);
router.post('/:auctionId', watchlistController.addToWatchlist);
router.delete('/:auctionId', watchlistController.removeFromWatchlist);

module.exports = router;
