'use strict';

const Category = require('../models/Category');

async function getAllCategories() {
  const categories = await Category.find().sort({ name: 1 });
  return categories;
}

async function createCategory({ name, gradient }) {
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  const existing = await Category.findOne({ slug });
  if (existing) {
    const err = new Error('Category already exists');
    err.statusCode = 409;
    throw err;
  }
  const category = await Category.create({ name, slug, gradient });
  return category;
}

async function updateCategory(id, updates) {
  if (updates.name) {
    updates.slug = updates.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  }
  const category = await Category.findByIdAndUpdate(id, updates, { new: true });
  if (!category) {
    const err = new Error('Category not found');
    err.statusCode = 404;
    throw err;
  }
  return category;
}

async function deleteCategory(id) {
  const category = await Category.findByIdAndDelete(id);
  if (!category) {
    const err = new Error('Category not found');
    err.statusCode = 404;
    throw err;
  }
  return { message: 'Category deleted successfully' };
}

module.exports = {
  getAllCategories,
  createCategory,
  updateCategory,
  deleteCategory,
};
