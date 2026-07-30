'use strict';

const Conversation = require('../models/Conversation');
const Message = require('../models/Message');
const Notification = require('../models/Notification');
const { emitMessage, emitNotification } = require('../socket');

async function getUserConversations(userId) {
  const conversations = await Conversation.find({ participants: userId })
    .populate('participants', 'name email avatar role')
    .populate('relatedAuction', 'title images currentBid')
    .sort({ 'lastMessage.createdAt': -1 });
  return conversations;
}

async function getConversationMessages(conversationId, userId) {
  const conversation = await Conversation.findById(conversationId);
  if (!conversation || !conversation.participants.includes(userId)) {
    const err = new Error('Conversation not found');
    err.statusCode = 404;
    throw err;
  }

  const messages = await Message.find({ conversation: conversationId })
    .populate('sender', 'name avatar')
    .sort({ createdAt: 1 });

  return messages;
}

async function startConversation(userId, { recipientId, auctionId, initialMessage }) {
  let conversation = await Conversation.findOne({
    participants: { $all: [userId, recipientId] },
    ...(auctionId ? { relatedAuction: auctionId } : {}),
  });

  if (!conversation) {
    conversation = await Conversation.create({
      participants: [userId, recipientId],
      relatedAuction: auctionId || null,
    });
  }

  if (initialMessage) {
    await sendMessage(userId, conversation._id, initialMessage);
  }

  const populated = await Conversation.findById(conversation._id)
    .populate('participants', 'name email avatar role')
    .populate('relatedAuction', 'title images');

  return populated;
}

async function sendMessage(senderId, conversationId, body) {
  const conversation = await Conversation.findById(conversationId);
  if (!conversation || !conversation.participants.some((p) => p.toString() === senderId.toString())) {
    const err = new Error('Conversation not found');
    err.statusCode = 404;
    throw err;
  }

  const message = await Message.create({
    conversation: conversationId,
    sender: senderId,
    body,
  });

  const populatedMessage = await Message.findById(message._id).populate('sender', 'name avatar');

  conversation.lastMessage = {
    text: body,
    sender: senderId,
    createdAt: new Date(),
  };
  await conversation.save();

  // Notify recipient(s)
  const recipientIds = conversation.participants.filter((p) => p.toString() !== senderId.toString());
  for (const recipientId of recipientIds) {
    emitMessage(recipientId.toString(), populatedMessage);

    const notif = await Notification.create({
      user: recipientId,
      type: 'new_message',
      title: 'New Message',
      body: body.length > 50 ? `${body.substring(0, 50)}...` : body,
      relatedEntity: { id: conversation._id, type: 'conversation' },
    });
    emitNotification(recipientId.toString(), notif);
  }

  return populatedMessage;
}

async function markConversationAsRead(conversationId, userId) {
  await Message.updateMany(
    { conversation: conversationId, sender: { $ne: userId }, readAt: null },
    { readAt: new Date() }
  );
  return { message: 'Conversation marked as read' };
}

module.exports = {
  getUserConversations,
  getConversationMessages,
  startConversation,
  sendMessage,
  markConversationAsRead,
};
