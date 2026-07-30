'use strict';

const Watchlist = require('../models/Watchlist');

async function getWatchlist(userId) {
  const items = await Watchlist.find({ user: userId })
    .populate({
      path: 'auction',
      populate: [
        { path: 'category', select: 'name slug gradient' },
        { path: 'seller', select: 'name email avatar' },
      ],
    })
    .sort({ addedAt: -1 });
  return items;
}

async function addToWatchlist(userId, auctionId) {
  const existing = await Watchlist.findOne({ user: userId, auction: auctionId });
  if (existing) {
    return existing;
  }
  const item = await Watchlist.create({ user: userId, auction: auctionId });
  return item;
}

async function removeFromWatchlist(userId, auctionId) {
  await Watchlist.findOneAndDelete({ user: userId, auction: auctionId });
  return { message: 'Removed from watchlist' };
}

module.exports = {
  getWatchlist,
  addToWatchlist,
  removeFromWatchlist,
};
