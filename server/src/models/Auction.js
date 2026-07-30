'use strict';

const mongoose = require('mongoose');

const auctionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Auction title is required'],
      trim: true,
      maxlength: [150, 'Title cannot exceed 150 characters'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
    },
    images: [
      {
        type: String,
      },
    ],
    gradient: {
      type: String,
      default: 'from-blue-600 via-blue-500 to-cyan-400',
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: [true, 'Category is required'],
    },
    categoryName: {
      type: String, // Denormalized for convenience
      trim: true,
    },
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Seller is required'],
    },
    startingPrice: {
      type: Number,
      required: [true, 'Starting price is required'],
      min: [0, 'Starting price cannot be negative'],
    },
    currentBid: {
      type: Number,
      required: true,
      default: function () {
        return this.startingPrice || 0;
      },
    },
    bidIncrement: {
      type: Number,
      default: 10,
      min: [1, 'Bid increment must be at least 1'],
    },
    bidCount: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ['draft', 'upcoming', 'live', 'ending_soon', 'sold', 'ended', 'removed'],
      default: 'live',
    },
    startsAt: {
      type: Date,
      default: Date.now,
    },
    endsAt: {
      type: Date,
      required: [true, 'End time is required'],
    },
    featured: {
      type: Boolean,
      default: false,
    },
    winner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
  },
  {
    timestamps: true,
    versionKey: false,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

auctionSchema.index({ status: 1, endsAt: 1 });
auctionSchema.index({ category: 1, status: 1 });
auctionSchema.index({ seller: 1 });

const Auction = mongoose.model('Auction', auctionSchema);

module.exports = Auction;
