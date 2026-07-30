'use strict';

const bidService = require('../services/bid.service');
const { sendSuccess } = require('../utils/apiResponse');

async function placeBid(req, res) {
  const result = await bidService.placeBid(req.user.id, req.body);
  return sendSuccess(res, result, 201);
}

async function getMyBids(req, res) {
  const bids = await bidService.getMyBids(req.user.id);
  return sendSuccess(res, { bids });
}

async function getAuctionBids(req, res) {
  const bids = await bidService.getAuctionBids(req.params.auctionId);
  return sendSuccess(res, { bids });
}

module.exports = {
  placeBid,
  getMyBids,
  getAuctionBids,
};
