'use strict';

const Order = require('../models/Order');

async function getBuyerOrders(buyerId) {
  const orders = await Order.find({ buyer: buyerId })
    .populate('auction', 'title images currentBid categoryName')
    .populate('seller', 'name email avatar')
    .sort({ createdAt: -1 });
  return orders;
}

async function getSellerOrders(sellerId) {
  const orders = await Order.find({ seller: sellerId })
    .populate('auction', 'title images currentBid categoryName')
    .populate('buyer', 'name email avatar address')
    .sort({ createdAt: -1 });
  return orders;
}

async function getAllOrdersAdmin() {
  const orders = await Order.find()
    .populate('auction', 'title images')
    .populate('buyer', 'name email')
    .populate('seller', 'name email')
    .sort({ createdAt: -1 });
  return orders;
}

async function updateOrderStatus(orderId, sellerOrAdminId, status) {
  const order = await Order.findById(orderId);
  if (!order) {
    const err = new Error('Order not found');
    err.statusCode = 404;
    throw err;
  }
  order.status = status;
  await order.save();
  return order;
}

module.exports = {
  getBuyerOrders,
  getSellerOrders,
  getAllOrdersAdmin,
  updateOrderStatus,
};
