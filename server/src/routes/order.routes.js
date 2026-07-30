'use strict';

const { Router } = require('express');
const orderController = require('../controllers/order.controller');
const { authenticate, authorize } = require('../middleware/authenticate');

const router = Router();

router.use(authenticate);

router.get('/mine', orderController.getBuyerOrders);
router.get('/seller', authorize('seller', 'admin'), orderController.getSellerOrders);
router.get('/admin/all', authorize('admin'), orderController.getAllOrdersAdmin);
router.patch('/:id/status', authorize('seller', 'admin'), orderController.updateOrderStatus);

module.exports = router;
