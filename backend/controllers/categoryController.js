import { Category } from '../models/Category.js';
import { defaultCategories } from '../config/categories.js';

export const getCategories = (_req, res) => {
  res.json(Category.all());
};

export const createCategory = (req, res) => {
  try {
    const category = Category.create(req.body);
    res.status(201).json(category);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateCategory = (req, res) => {
  try {
    const category = Category.update(req.params.id, req.body);
    if (!category) return res.status(404).json({ message: 'Category not found' });
    res.json(category);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteCategory = (req, res) => {
  const removed = Category.delete(req.params.id);
  if (!removed) return res.status(404).json({ message: 'Category not found or cannot be deleted' });
  res.json({ message: 'Category removed' });
};

export const breakdown = (_req, res) => {
  const totals = defaultCategories.reduce(
    (acc, category) => {
      acc[category.type] = (acc[category.type] || 0) + category.defaultBudgetPercentage;
      return acc;
    },
    {}
  );
  res.json(totals);
};

export const allocation = (_req, res) => {
  const grouped = defaultCategories.reduce(
    (acc, category) => {
      acc[category.type] = acc[category.type] || [];
      acc[category.type].push({
        id: category.id,
        name: category.name,
        defaultBudgetPercentage: category.defaultBudgetPercentage,
      });
      return acc;
    },
    {}
  );
  res.json(grouped);
};
