'use strict';

const { Router } = require('express');
const { body } = require('express-validator');
const messageController = require('../controllers/message.controller');
const validate = require('../middleware/validate');
const { authenticate } = require('../middleware/authenticate');

const router = Router();

router.use(authenticate);

router.get('/', messageController.getConversations);
router.post('/', messageController.startConversation);
router.get('/:id/messages', messageController.getMessages);
router.post(
  '/:id/messages',
  [body('body').trim().notEmpty().withMessage('Message body is required')],
  validate,
  messageController.sendMessage
);
router.patch('/:id/read', messageController.markRead);

module.exports = router;
