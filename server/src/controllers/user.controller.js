'use strict';

const userService = require('../services/user.service');
const { sendSuccess } = require('../utils/apiResponse');

async function getProfile(req, res) {
  const user = await userService.getProfile(req.user.id);
  return sendSuccess(res, { user });
}

async function updateProfile(req, res) {
  const user = await userService.updateProfile(req.user.id, req.body);
  return sendSuccess(res, { user });
}

async function updatePassword(req, res) {
  const result = await userService.updatePassword(req.user.id, req.body);
  return sendSuccess(res, result);
}

async function deleteAccount(req, res) {
  const result = await userService.deleteAccount(req.user.id);
  return sendSuccess(res, result);
}

async function getAllUsersAdmin(req, res) {
  const users = await userService.getAllUsersAdmin();
  return sendSuccess(res, { users });
}

async function updateUserStatusAdmin(req, res) {
  const user = await userService.updateUserStatusAdmin(req.params.id, req.body);
  return sendSuccess(res, { user });
}

async function deleteUserAdmin(req, res) {
  const result = await userService.deleteUserAdmin(req.params.id);
  return sendSuccess(res, result);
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
