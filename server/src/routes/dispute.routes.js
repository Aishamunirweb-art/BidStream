'use strict';

const { Router } = require('express');
const { body } = require('express-validator');
const reportController = require('../controllers/report.controller');
const validate = require('../middleware/validate');
const { authenticate, authorize } = require('../middleware/authenticate');

const router = Router();

router.use(authenticate);

router.post(
  '/',
  [
    body('against').notEmpty().withMessage('Against user ID is required'),
    body('description').notEmpty().withMessage('Description is required'),
  ],
  validate,
  reportController.createDispute
);

router.get('/admin', authorize('admin'), reportController.getDisputesAdmin);
router.patch('/:id/status', authorize('admin'), reportController.updateDisputeStatus);

module.exports = router;
