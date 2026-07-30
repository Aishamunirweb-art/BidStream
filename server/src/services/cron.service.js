'use strict';

const cron = require('node-cron');
const mongoose = require('mongoose');
const Auction = require('../models/Auction');
const Order = require('../models/Order');
const Notification = require('../models/Notification');
const Bid = require('../models/Bid');
const logger = require('../utils/logger');
const { emitNotification } = require('../socket');

function startAuctionLifecycleCron() {
  // Run every minute
  cron.schedule('* * * * *', async () => {
    try {
      if (mongoose.connection.readyState !== 1) {
        return;
      }
      const now = new Date();

      // 1. Flip upcoming -> live
      await Auction.updateMany(
        { status: 'upcoming', startsAt: { $lte: now } },
        { status: 'live' }
      );

      // 2. Flip live -> ending_soon if endsAt is within 1 hour
      const oneHourFromNow = new Date(now.getTime() + 60 * 60 * 1000);
      await Auction.updateMany(
        { status: 'live', endsAt: { $lte: oneHourFromNow } },
        { status: 'ending_soon' }
      );

      // 3. Close expired auctions (live or ending_soon where endsAt <= now)
      const expiredAuctions = await Auction.find({
        status: { $in: ['live', 'ending_soon'] },
        endsAt: { $lte: now },
      });

      for (const auction of expiredAuctions) {
        if (auction.bidCount > 0) {
          // Find winning bid
          const winningBid = await Bid.findOne({ auction: auction._id, status: 'winning' })
            .sort({ amount: -1 });

          if (winningBid) {
            auction.status = 'sold';
            auction.winner = winningBid.bidder;
            await auction.save();

            // Create Order
            const order = await Order.create({
              auction: auction._id,
              buyer: winningBid.bidder,
              seller: auction.seller,
              amount: winningBid.amount,
              status: 'processing',
              paymentStatus: 'paid',
            });

            // Update winning bid status to 'won'
            winningBid.status = 'won';
            await winningBid.save();

            // Update other bids to 'lost'
            await Bid.updateMany(
              { auction: auction._id, _id: { $ne: winningBid._id } },
              { status: 'lost' }
            );

            // Winner notification
            const winnerNotif = await Notification.create({
              user: winningBid.bidder,
              type: 'auction_won',
              title: 'Auction Won!',
              body: `Congratulations! You won the auction for "${auction.title}" with a bid of $${winningBid.amount}.`,
              relatedEntity: { id: auction._id, type: 'auction' },
            });
            emitNotification(winningBid.bidder.toString(), winnerNotif);

            // Seller notification
            const sellerNotif = await Notification.create({
              user: auction.seller,
              type: 'auction_won',
              title: 'Item Sold!',
              body: `Your auction for "${auction.title}" has ended and sold for $${winningBid.amount}.`,
              relatedEntity: { id: order._id, type: 'order' },
            });
            emitNotification(auction.seller.toString(), sellerNotif);
          } else {
            auction.status = 'ended';
            await auction.save();
          }
        } else {
          auction.status = 'ended';
          await auction.save();
        }
      }
    } catch (err) {
      logger.error(`Error in auction lifecycle cron: ${err.message}`);
    }
  });

  logger.info('Auction lifecycle cron job started (every 1m)');
}

module.exports = { startAuctionLifecycleCron };
