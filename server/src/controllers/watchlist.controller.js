'use strict';

const watchlistService = require('../services/watchlist.service');
const { sendSuccess } = require('../utils/apiResponse');

async function getWatchlist(req, res) {
  const watchlist = await watchlistService.getWatchlist(req.user.id);
  return sendSuccess(res, { watchlist });
}

async function addToWatchlist(req, res) {
  const item = await watchlistService.addToWatchlist(req.user.id, req.params.auctionId);
  return sendSuccess(res, { item }, 201);
}

async function removeFromWatchlist(req, res) {
  const result = await watchlistService.removeFromWatchlist(req.user.id, req.params.auctionId);
  return sendSuccess(res, result);
}

module.exports = {
  getWatchlist,
  addToWatchlist,
  removeFromWatchlist,
};
