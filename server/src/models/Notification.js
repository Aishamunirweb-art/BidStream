'use strict';

const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    type: {
      type: String,
      enum: [
        'outbid',
        'auction_won',
        'auction_lost',
        'ending_soon',
        'new_message',
        'payment',
        'system',
        'promotion',
      ],
      default: 'system',
    },
    title: {
      type: String,
      required: true,
    },
    body: {
      type: String,
      required: true,
    },
    relatedEntity: {
      id: { type: mongoose.Schema.Types.ObjectId },
      type: { type: String }, // 'auction', 'order', 'conversation'
    },
    readAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

notificationSchema.index({ user: 1, createdAt: -1 });

const Notification = mongoose.model('Notification', notificationSchema);

module.exports = Notification;
