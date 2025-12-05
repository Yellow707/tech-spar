const { v4: uuid } = require('uuid');
const pool = require('../config/database');
const Category = require('../models/Category');
const { defaultCategories } = require('../config/categories');

let defaultsSeeded = false;

async function seedDefaultCategories() {
  if (defaultsSeeded) return;
  try {
    const { rows } = await pool.query('SELECT COUNT(*)::int AS count FROM categories;');
    if (rows[0].count > 0) {
      defaultsSeeded = true;
      return;
    }

    for (const cat of defaultCategories) {
      await Category.createCategory({
        ...cat,
        createdBy: null,
        isCustom: false,
      });
      if (cat.subcategories?.length) {
        // eslint-disable-next-line no-await-in-loop
        for (const sub of cat.subcategories) {
          // eslint-disable-next-line no-await-in-loop
          await Category.addSubcategory(cat.id, { ...sub });
        }
      }
    }
    defaultsSeeded = true;
  } catch (err) {
    console.error('Failed to seed default categories', err);
  }
}

async function getAll(req, res, next) {
  try {
    await seedDefaultCategories();
    const categories = await Category.getAllCategories();
    const withSubs = await Promise.all(
      categories.map(async (cat) => ({
        ...cat,
        subcategories: await Category.getSubcategories(cat.id),
      })),
    );
    return res.json(withSubs);
  } catch (error) {
    return next(error);
  }
}

async function getByType(req, res, next) {
  try {
    await seedDefaultCategories();
    const categories = await Category.getCategoriesByType(req.params.type);
    const withSubs = await Promise.all(
      categories.map(async (cat) => ({
        ...cat,
        subcategories: await Category.getSubcategories(cat.id),
      })),
    );
    return res.json(withSubs);
  } catch (error) {
    return next(error);
  }
}

async function getOne(req, res, next) {
  try {
    const category = await Category.getCategoryById(req.params.id);
    if (!category) return res.status(404).json({ message: 'Category not found' });
    const subcategories = await Category.getSubcategories(category.id);
    return res.json({ ...category, subcategories });
  } catch (error) {
    return next(error);
  }
}

async function create(req, res, next) {
  try {
    const payload = { ...req.body };
    payload.id = payload.id || uuid();
    payload.isCustom = true;
    payload.createdBy = req.user?.id || null;
    const category = await Category.createCategory(payload);
    return res.status(201).json(category);
  } catch (error) {
    return next(error);
  }
}

async function update(req, res, next) {
  try {
    const updated = await Category.updateCategory(req.params.id, req.body);
    if (!updated) return res.status(404).json({ message: 'Category not found' });
    return res.json(updated);
  } catch (error) {
    return next(error);
  }
}

async function remove(req, res, next) {
  try {
    const deleted = await Category.softDeleteCategory(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Category not found' });
    return res.json({ id: deleted.id, message: 'Category deactivated' });
  } catch (error) {
    return next(error);
  }
}

async function addSubcategory(req, res, next) {
  try {
    const sub = await Category.addSubcategory(req.params.id, {
      id: req.body.id || uuid(),
      name: req.body.name,
      icon: req.body.icon,
      order: req.body.order,
    });
    return res.status(201).json(sub);
  } catch (error) {
    return next(error);
  }
}

async function removeSubcategory(req, res, next) {
  try {
    const removed = await Category.removeSubcategory(req.params.id, req.params.subId);
    if (!removed) return res.status(404).json({ message: 'Subcategory not found' });
    return res.json({ id: removed.id, message: 'Subcategory deactivated' });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  getAll,
  getByType,
  getOne,
  create,
  update,
  remove,
  addSubcategory,
  removeSubcategory,
};
