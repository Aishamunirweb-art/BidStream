'use strict';

const auctionService = require('../services/auction.service');
const { sendSuccess } = require('../utils/apiResponse');

async function getAuctions(req, res) {
  const result = await auctionService.getAuctions(req.query);
  return sendSuccess(res, result);
}

async function getFeaturedAuctions(_req, res) {
  const auctions = await auctionService.getFeaturedAuctions();
  return sendSuccess(res, { auctions });
}

async function getAuctionById(req, res) {
  const auction = await auctionService.getAuctionById(req.params.id);
  return sendSuccess(res, { auction });
}

async function createAuction(req, res) {
  const auction = await auctionService.createAuction(req.user.id, req.body);
  return sendSuccess(res, { auction }, 201);
}

async function updateAuction(req, res) {
  const auction = await auctionService.updateAuction(
    req.params.id,
    req.user.id,
    req.user.role,
    req.body
  );
  return sendSuccess(res, { auction });
}

async function deleteAuction(req, res) {
  const result = await auctionService.deleteAuction(
    req.params.id,
    req.user.id,
    req.user.role
  );
  return sendSuccess(res, result);
}

async function getMySellerAuctions(req, res) {
  const auctions = await auctionService.getSellerAuctions(req.user.id, req.query);
  return sendSuccess(res, { auctions });
}

async function getSellerAnalytics(req, res) {
  const stats = await auctionService.getSellerAnalytics(req.user.id);
  return sendSuccess(res, { stats });
}

module.exports = {
  getAuctions,
  getFeaturedAuctions,
  getAuctionById,
  createAuction,
  updateAuction,
  deleteAuction,
  getMySellerAuctions,
  getSellerAnalytics,
};
