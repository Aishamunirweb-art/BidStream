'use strict';

const { Router } = require('express');
const { body } = require('express-validator');
const userController = require('../controllers/user.controller');
const validate = require('../middleware/validate');
const { authenticate, authorize } = require('../middleware/authenticate');

const router = Router();

router.use(authenticate);

router.get('/me', userController.getProfile);
router.patch('/me', userController.updateProfile);
router.patch(
  '/me/password',
  [
    body('currentPassword').notEmpty().withMessage('Current password is required'),
    body('newPassword').isLength({ min: 6 }).withMessage('New password must be at least 6 characters'),
  ],
  validate,
  userController.updatePassword
);
router.delete('/me', userController.deleteAccount);

// Admin
router.get('/', authorize('admin'), userController.getAllUsersAdmin);
router.patch('/:id/status', authorize('admin'), userController.updateUserStatusAdmin);
router.delete('/:id', authorize('admin'), userController.deleteUserAdmin);

module.exports = router;
