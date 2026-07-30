'use strict';

const notificationService = require('../services/notification.service');
const { sendSuccess } = require('../utils/apiResponse');

async function getNotifications(req, res) {
  const notifications = await notificationService.getUserNotifications(req.user.id);
  return sendSuccess(res, { notifications });
}

async function markRead(req, res) {
  const notification = await notificationService.markAsRead(req.params.id, req.user.id);
  return sendSuccess(res, { notification });
}

async function markAllRead(req, res) {
  const result = await notificationService.markAllAsRead(req.user.id);
  return sendSuccess(res, result);
}

async function deleteNotification(req, res) {
  const result = await notificationService.deleteNotification(req.params.id, req.user.id);
  return sendSuccess(res, result);
}

module.exports = {
  getNotifications,
  markRead,
  markAllRead,
  deleteNotification,
};
