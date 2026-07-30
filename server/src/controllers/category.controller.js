'use strict';

const categoryService = require('../services/category.service');
const { sendSuccess } = require('../utils/apiResponse');

async function getCategories(_req, res) {
  const categories = await categoryService.getAllCategories();
  return sendSuccess(res, { categories });
}

async function createCategory(req, res) {
  const category = await categoryService.createCategory(req.body);
  return sendSuccess(res, { category }, 201);
}

async function updateCategory(req, res) {
  const category = await categoryService.updateCategory(req.params.id, req.body);
  return sendSuccess(res, { category });
}

async function deleteCategory(req, res) {
  const result = await categoryService.deleteCategory(req.params.id);
  return sendSuccess(res, result);
}

module.exports = {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
};
