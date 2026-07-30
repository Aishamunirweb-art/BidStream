'use strict';

const Notification = require('../models/Notification');

async function getUserNotifications(userId) {
  const notifications = await Notification.find({ user: userId }).sort({ createdAt: -1 });
  return notifications;
}

async function markAsRead(notificationId, userId) {
  const notification = await Notification.findOneAndUpdate(
    { _id: notificationId, user: userId },
    { readAt: new Date() },
    { new: true }
  );
  if (!notification) {
    const err = new Error('Notification not found');
    err.statusCode = 404;
    throw err;
  }
  return notification;
}

async function markAllAsRead(userId) {
  await Notification.updateMany({ user: userId, readAt: null }, { readAt: new Date() });
  return { message: 'All notifications marked as read' };
}

async function deleteNotification(notificationId, userId) {
  await Notification.findOneAndDelete({ _id: notificationId, user: userId });
  return { message: 'Notification deleted' };
}

module.exports = {
  getUserNotifications,
  markAsRead,
  markAllAsRead,
  deleteNotification,
};
