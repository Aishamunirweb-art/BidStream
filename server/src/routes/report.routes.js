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
    body('type').notEmpty().withMessage('Report type is required'),
    body('targetId').notEmpty().withMessage('Target ID is required'),
    body('description').notEmpty().withMessage('Description is required'),
  ],
  validate,
  reportController.createReport
);

router.get('/admin', authorize('admin'), reportController.getReportsAdmin);
router.patch('/:id/status', authorize('admin'), reportController.updateReportStatus);

module.exports = router;
