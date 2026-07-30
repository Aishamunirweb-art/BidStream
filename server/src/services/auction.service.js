'use strict';

const Auction = require('../models/Auction');
const Category = require('../models/Category');

async function getAuctions(query) {
  const page = parseInt(query.page, 10) || 1;
  const limit = parseInt(query.limit, 10) || 12;
  const skip = (page - 1) * limit;

  const filter = {};

  // Category filter
  if (query.category && query.category !== 'All' && query.category !== 'all') {
    // Can be ObjectId or Category Name or Slug
    if (query.category.match(/^[0-9a-fA-F]{24}$/)) {
      filter.category = query.category;
    } else {
      const cat = await Category.findOne({
        $or: [{ name: new RegExp(`^${query.category}$`, 'i') }, { slug: query.category.toLowerCase() }],
      });
      if (cat) {
        filter.category = cat._id;
      } else {
        filter.categoryName = new RegExp(`^${query.category}$`, 'i');
      }
    }
  }

  // Status filter
  if (query.status && query.status !== 'all') {
    filter.status = query.status;
  } else {
    // By default exclude removed/draft from public listing unless seller/admin requested
    filter.status = { $ne: 'removed' };
  }

  // Search filter
  if (query.search && query.search.trim()) {
    const searchRegex = new RegExp(query.search.trim(), 'i');
    filter.$or = [
      { title: searchRegex },
      { description: searchRegex },
      { categoryName: searchRegex },
    ];
  }

  // Featured filter
  if (query.featured === 'true' || query.featured === true) {
    filter.featured = true;
  }

  // Sorting
  let sort = { createdAt: -1 };
  switch (query.sort) {
    case 'ending_soon':
      sort = { endsAt: 1 };
      break;
    case 'highest_bid':
      sort = { currentBid: -1 };
      break;
    case 'lowest_bid':
      sort = { currentBid: 1 };
      break;
    case 'most_popular':
      sort = { bidCount: -1 };
      break;
    case 'newest':
    default:
      sort = { createdAt: -1 };
      break;
  }

  const [auctions, total] = await Promise.all([
    Auction.find(filter)
      .populate('seller', 'name email avatar isVerified')
      .populate('category', 'name slug gradient')
      .sort(sort)
      .skip(skip)
      .limit(limit),
    Auction.countDocuments(filter),
  ]);

  return {
    auctions,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit) || 1,
    },
  };
}

async function getFeaturedAuctions() {
  const auctions = await Auction.find({ featured: true, status: { $in: ['live', 'ending_soon', 'upcoming'] } })
    .populate('seller', 'name email avatar isVerified')
    .populate('category', 'name slug gradient')
    .limit(6);
  return auctions;
}

async function getAuctionById(id) {
  const auction = await Auction.findById(id)
    .populate('seller', 'name email avatar bio isVerified businessName')
    .populate('category', 'name slug gradient')
    .populate('winner', 'name email avatar');
  if (!auction) {
    const err = new Error('Auction not found');
    err.statusCode = 404;
    throw err;
  }
  return auction;
}

async function createAuction(sellerId, auctionData) {
  let categoryObj = null;
  if (auctionData.category) {
    if (auctionData.category.match(/^[0-9a-fA-F]{24}$/)) {
      categoryObj = await Category.findById(auctionData.category);
    } else {
      categoryObj = await Category.findOne({
        $or: [{ name: new RegExp(`^${auctionData.category}$`, 'i') }, { slug: auctionData.category.toLowerCase() }],
      });
      if (!categoryObj) {
        const slug = auctionData.category.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        categoryObj = await Category.create({ name: auctionData.category, slug });
      }
    }
  }

  const startsAt = auctionData.startsAt ? new Date(auctionData.startsAt) : new Date();
  const durationHours = auctionData.durationHours ? parseInt(auctionData.durationHours, 10) : 24;
  const endsAt = auctionData.endsAt ? new Date(auctionData.endsAt) : new Date(startsAt.getTime() + durationHours * 3600 * 1000);

  const status = startsAt > new Date() ? 'upcoming' : 'live';

  const auction = await Auction.create({
    ...auctionData,
    seller: sellerId,
    category: categoryObj ? categoryObj._id : undefined,
    categoryName: categoryObj ? categoryObj.name : auctionData.category,
    currentBid: auctionData.startingPrice,
    startsAt,
    endsAt,
    status,
  });

  return auction;
}

async function updateAuction(auctionId, userId, userRole, updates) {
  const auction = await Auction.findById(auctionId);
  if (!auction) {
    const err = new Error('Auction not found');
    err.statusCode = 404;
    throw err;
  }

  if (auction.seller.toString() !== userId.toString() && userRole !== 'admin') {
    const err = new Error('Forbidden - You cannot edit this auction');
    err.statusCode = 403;
    throw err;
  }

  Object.assign(auction, updates);
  await auction.save();
  return auction;
}

async function deleteAuction(auctionId, userId, userRole) {
  const auction = await Auction.findById(auctionId);
  if (!auction) {
    const err = new Error('Auction not found');
    err.statusCode = 404;
    throw err;
  }

  if (auction.seller.toString() !== userId.toString() && userRole !== 'admin') {
    const err = new Error('Forbidden - You cannot delete this auction');
    err.statusCode = 403;
    throw err;
  }

  auction.status = 'removed';
  await auction.save();
  return { message: 'Auction removed successfully' };
}

async function getSellerAuctions(sellerId, query = {}) {
  const filter = { seller: sellerId, status: { $ne: 'removed' } };
  if (query.status && query.status !== 'all') {
    filter.status = query.status;
  }
  const auctions = await Auction.find(filter)
    .populate('category', 'name slug')
    .sort({ createdAt: -1 });
  return auctions;
}

async function getSellerAnalytics(sellerId) {
  const auctions = await Auction.find({ seller: sellerId, status: { $ne: 'removed' } });
  const totalAuctions = auctions.length;
  const activeAuctions = auctions.filter((a) => ['live', 'ending_soon'].includes(a.status)).length;
  const totalBids = auctions.reduce((acc, a) => acc + (a.bidCount || 0), 0);
  const totalRevenue = auctions
    .filter((a) => a.status === 'sold')
    .reduce((acc, a) => acc + (a.currentBid || 0), 0);

  return {
    totalAuctions,
    activeAuctions,
    totalBids,
    totalRevenue,
  };
}

module.exports = {
  getAuctions,
  getFeaturedAuctions,
  getAuctionById,
  createAuction,
  updateAuction,
  deleteAuction,
  getSellerAuctions,
  getSellerAnalytics,
};
