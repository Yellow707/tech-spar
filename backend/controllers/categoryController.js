import { v4 as uuid } from 'uuid';
import { addCategory, dataStore, getAllCategories, removeCategory, updateCategory } from '../models/dataStore.js';

export const listCategories = (_req, res) => {
  res.json(getAllCategories());
};

export const listByType = (req, res) => {
  const categories = getAllCategories().filter((cat) => cat.type === req.params.type);
  res.json(categories);
};

export const getCategory = (req, res) => {
  const category = getAllCategories().find((cat) => cat.id === req.params.id);
  if (!category) return res.status(404).json({ message: 'Category not found' });
  res.json(category);
};

export const createCategory = (req, res) => {
  const payload = { ...req.body, id: req.body.id || uuid() };
  const created = addCategory(payload);
  res.status(201).json(created);
};

export const editCategory = (req, res) => {
  const updated = updateCategory(req.params.id, req.body);
  if (!updated) return res.status(404).json({ message: 'Category not found' });
  res.json(updated);
};

export const deleteCategory = (req, res) => {
  const hasExpenses = dataStore.expenses.some((exp) => exp.categoryId === req.params.id);
  if (hasExpenses) return res.status(400).json({ message: 'Category has expenses and cannot be removed' });
  const removed = removeCategory(req.params.id);
  if (!removed) return res.status(404).json({ message: 'Category not found or locked' });
  res.json({ message: 'Category removed' });
};

export const addSubcategory = (req, res) => {
  const category = getAllCategories().find((cat) => cat.id === req.params.id);
  if (!category) return res.status(404).json({ message: 'Category not found' });
  category.subcategories.push({ id: uuid(), ...req.body });
  res.status(201).json(category);
};

export const deleteSubcategory = (req, res) => {
  const category = getAllCategories().find((cat) => cat.id === req.params.id);
  if (!category) return res.status(404).json({ message: 'Category not found' });
  category.subcategories = category.subcategories.filter((sub) => sub.id !== req.params.subId);
  res.json(category);
};

export const breakdown = (req, res) => {
  const categories = getAllCategories();
  const expenses = dataStore.expenses.filter((exp) => exp.userId === req.user.id);
  const totals = expenses.reduce((acc, exp) => {
    acc[exp.categoryId] = (acc[exp.categoryId] || 0) + Number(exp.amount || 0);
    return acc;
  }, {});
  const result = categories.map((cat) => ({
    categoryId: cat.id,
    name: cat.name,
    type: cat.type,
    total: totals[cat.id] || 0,
    color: cat.color,
  }));
  res.json(result);
};

export const allocation = (req, res) => {
  const categories = getAllCategories();
  const expenses = dataStore.expenses.filter((exp) => exp.userId === req.user.id);
  const totalSpent = expenses.reduce((sum, exp) => sum + Number(exp.amount || 0), 0);
  const income = dataStore.financialData.get(req.user.id)?.monthlyIncome || 0;
  const result = categories.map((cat) => {
    const spent = expenses
      .filter((exp) => exp.categoryId === cat.id)
      .reduce((sum, exp) => sum + Number(exp.amount || 0), 0);
    const actualPercent = income ? Math.round((spent / income) * 100) : 0;
    return {
      categoryId: cat.id,
      name: cat.name,
      recommendedPercent: cat.defaultBudgetPercentage,
      actualPercent,
      difference: actualPercent - (cat.defaultBudgetPercentage || 0),
    };
  });
  res.json({ totalSpent, income, categories: result });
};
