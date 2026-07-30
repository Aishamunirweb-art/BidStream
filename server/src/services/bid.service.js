'use strict';

const mongoose = require('mongoose');
const Auction = require('../models/Auction');
const Bid = require('../models/Bid');
const Notification = require('../models/Notification');
const { emitNewBid, emitNotification } = require('../socket');

const SOFT_CLOSE_THRESHOLD_MS = (parseInt(process.env.SOFT_CLOSE_THRESHOLD_SECONDS, 10) || 120) * 1000;
const SOFT_CLOSE_EXTEND_MS = (parseInt(process.env.SOFT_CLOSE_EXTEND_SECONDS, 10) || 120) * 1000;

async function placeBid(bidderId, { auctionId, amount }) {
  const now = new Date();

  const auction = await Auction.findById(auctionId);
  if (!auction) {
    const err = new Error('Auction not found');
    err.statusCode = 404;
    throw err;
  }

  // 1. Status & time check
  if (!['live', 'ending_soon'].includes(auction.status) || new Date(auction.endsAt) <= now) {
    const err = new Error('This auction is not active');
    err.statusCode = 400;
    throw err;
  }

  // 2. Seller check
  if (auction.seller.toString() === bidderId.toString()) {
    const err = new Error('Sellers cannot bid on their own auctions');
    err.statusCode = 400;
    throw err;
  }

  // 3. Amount check
  const minRequiredBid = (auction.currentBid || auction.startingPrice) + (auction.bidIncrement || 10);
  if (amount < minRequiredBid) {
    const err = new Error(`Bid must be at least $${minRequiredBid}`);
    err.statusCode = 400;
    throw err;
  }

  // Find previous winning bid
  const previousWinningBid = await Bid.findOne({ auction: auction._id, status: 'winning' });

  // 4. Update Auction state
  auction.currentBid = amount;
  auction.bidCount = (auction.bidCount || 0) + 1;

  // Anti-sniping soft close check
  const timeRemaining = new Date(auction.endsAt).getTime() - now.getTime();
  if (timeRemaining > 0 && timeRemaining <= SOFT_CLOSE_THRESHOLD_MS) {
    auction.endsAt = new Date(new Date(auction.endsAt).getTime() + SOFT_CLOSE_EXTEND_MS);
    if (auction.status === 'live') {
      auction.status = 'ending_soon';
    }
  }

  await auction.save();

  // 5. Flip previous winning bid status to outbid
  if (previousWinningBid && previousWinningBid.bidder.toString() !== bidderId.toString()) {
    previousWinningBid.status = 'outbid';
    await previousWinningBid.save();

    // Create Notification for outbid user
    const outbidNotif = await Notification.create({
      user: previousWinningBid.bidder,
      type: 'outbid',
      title: 'You have been outbid!',
      body: `Someone placed a higher bid of $${amount} on "${auction.title}".`,
      relatedEntity: { id: auction._id, type: 'auction' },
    });
    emitNotification(previousWinningBid.bidder.toString(), outbidNotif);
  }

  // 6. Create new Bid
  const newBid = await Bid.create({
    auction: auction._id,
    bidder: bidderId,
    amount,
    status: 'winning',
    placedAt: now,
  });

  const populatedBid = await Bid.findById(newBid._id).populate('bidder', 'name avatar');

  // 7. Emit Real-time Socket Event
  emitNewBid(auction._id.toString(), {
    auctionId: auction._id,
    currentBid: auction.currentBid,
    bidCount: auction.bidCount,
    endsAt: auction.endsAt,
    latestBid: populatedBid,
  });

  return { auction, bid: populatedBid };
}

async function getMyBids(bidderId) {
  const bids = await Bid.find({ bidder: bidderId })
    .populate({
      path: 'auction',
      populate: [
        { path: 'category', select: 'name slug gradient' },
        { path: 'seller', select: 'name email avatar' },
      ],
    })
    .sort({ createdAt: -1 });

  return bids;
}

async function getAuctionBids(auctionId) {
  const bids = await Bid.find({ auction: auctionId })
    .populate('bidder', 'name avatar')
    .sort({ amount: -1, createdAt: -1 });

  return bids;
}

module.exports = {
  placeBid,
  getMyBids,
  getAuctionBids,
};
