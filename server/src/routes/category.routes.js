'use strict';

const { Router } = require('express');
const { body } = require('express-validator');
const categoryController = require('../controllers/category.controller');
const validate = require('../middleware/validate');
const { authenticate, authorize } = require('../middleware/authenticate');

const router = Router();

router.get('/', categoryController.getCategories);

router.post(
  '/',
  authenticate,
  authorize('admin'),
  [body('name').trim().notEmpty().withMessage('Category name is required')],
  validate,
  categoryController.createCategory
);

router.patch(
  '/:id',
  authenticate,
  authorize('admin'),
  categoryController.updateCategory
);

router.delete(
  '/:id',
  authenticate,
  authorize('admin'),
  categoryController.deleteCategory
);

module.exports = router;
