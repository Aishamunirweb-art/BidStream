'use strict';

const orderService = require('../services/order.service');
const { sendSuccess } = require('../utils/apiResponse');

async function getBuyerOrders(req, res) {
  const orders = await orderService.getBuyerOrders(req.user.id);
  return sendSuccess(res, { orders });
}

async function getSellerOrders(req, res) {
  const orders = await orderService.getSellerOrders(req.user.id);
  return sendSuccess(res, { orders });
}

async function getAllOrdersAdmin(req, res) {
  const orders = await orderService.getAllOrdersAdmin();
  return sendSuccess(res, { orders });
}

async function updateOrderStatus(req, res) {
  const order = await orderService.updateOrderStatus(req.params.id, req.user.id, req.body.status);
  return sendSuccess(res, { order });
}

module.exports = {
  getBuyerOrders,
  getSellerOrders,
  getAllOrdersAdmin,
  updateOrderStatus,
};
