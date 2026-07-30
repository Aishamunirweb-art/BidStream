'use strict';

const User = require('../models/User');

async function getProfile(userId) {
  const user = await User.findById(userId).select('-password');
  if (!user) {
    const err = new Error('User not found');
    err.statusCode = 404;
    throw err;
  }
  return user;
}

async function updateProfile(userId, updates) {
  delete updates.password;
  delete updates.role; // Role updates handled via admin route
  const user = await User.findByIdAndUpdate(userId, updates, { new: true }).select('-password');
  return user;
}

async function updatePassword(userId, { currentPassword, newPassword }) {
  const user = await User.findById(userId);
  if (!user) {
    const err = new Error('User not found');
    err.statusCode = 404;
    throw err;
  }
  const isMatch = await user.comparePassword(currentPassword);
  if (!isMatch) {
    const err = new Error('Current password does not match');
    err.statusCode = 400;
    throw err;
  }
  user.password = newPassword;
  await user.save();
  return { message: 'Password updated successfully' };
}

async function deleteAccount(userId) {
  await User.findByIdAndUpdate(userId, { isActive: false, status: 'suspended' });
  return { message: 'Account deactivated' };
}

// Admin
async function getAllUsersAdmin() {
  const users = await User.find().select('-password').sort({ createdAt: -1 });
  return users;
}

async function updateUserStatusAdmin(userId, { status, role, isVerified }) {
  const updates = {};
  if (status) updates.status = status;
  if (role) updates.role = role;
  if (isVerified !== undefined) updates.isVerified = isVerified;

  const user = await User.findByIdAndUpdate(userId, updates, { new: true }).select('-password');
  return user;
}

async function deleteUserAdmin(userId) {
  const user = await User.findByIdAndDelete(userId);
  if (!user) {
    const err = new Error('User not found');
    err.statusCode = 404;
    throw err;
  }
  return { message: 'User permanently deleted' };
}

module.exports = {
  getProfile,
  updateProfile,
  updatePassword,
  deleteAccount,
  getAllUsersAdmin,
  updateUserStatusAdmin,
  deleteUserAdmin,
};
