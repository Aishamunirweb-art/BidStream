'use strict';

const messageService = require('../services/message.service');
const { sendSuccess } = require('../utils/apiResponse');

async function getConversations(req, res) {
  const conversations = await messageService.getUserConversations(req.user.id);
  return sendSuccess(res, { conversations });
}

async function getMessages(req, res) {
  const messages = await messageService.getConversationMessages(req.params.id, req.user.id);
  return sendSuccess(res, { messages });
}

async function startConversation(req, res) {
  const conversation = await messageService.startConversation(req.user.id, req.body);
  return sendSuccess(res, { conversation }, 201);
}

async function sendMessage(req, res) {
  const message = await messageService.sendMessage(req.user.id, req.params.id, req.body.body);
  return sendSuccess(res, { message }, 201);
}

async function markRead(req, res) {
  const result = await messageService.markConversationAsRead(req.params.id, req.user.id);
  return sendSuccess(res, result);
}

module.exports = {
  getConversations,
  getMessages,
  startConversation,
  sendMessage,
  markRead,
};
