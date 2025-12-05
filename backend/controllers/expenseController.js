const { v4: uuid } = require('uuid');
const Expense = require('../models/Expense');

async function addExpense(req, res, next) {
  try {
    const expense = await Expense.createExpense({
      id: uuid(),
      userId: req.user.id,
      categoryId: req.body.categoryId,
      subcategoryId: req.body.subcategoryId,
      amount: req.body.amount,
      description: req.body.description,
      date: req.body.date || new Date(),
      tags: req.body.tags || [],
    });
    return res.status(201).json(expense);
  } catch (error) {
    return next(error);
  }
}

async function getExpenses(req, res, next) {
  try {
    const { category, subcategory, start, end } = req.query;
    const expenses = await Expense.getExpenses(req.user.id, {
      categoryId: category,
      subcategoryId: subcategory,
      startDate: start,
      endDate: end,
    });
    return res.json(expenses);
  } catch (error) {
    return next(error);
  }
}

async function updateExpense(req, res, next) {
  try {
    const updated = await Expense.updateExpense(req.params.id, req.user.id, req.body);
    if (!updated) return res.status(404).json({ message: 'Expense not found' });
    return res.json(updated);
  } catch (error) {
    return next(error);
  }
}

async function deleteExpense(req, res, next) {
  try {
    const deleted = await Expense.deleteExpense(req.params.id, req.user.id);
    if (!deleted) return res.status(404).json({ message: 'Expense not found' });
    return res.json({ id: deleted.id });
  } catch (error) {
    return next(error);
  }
}

async function statsByCategory(req, res, next) {
  try {
    const stats = await Expense.getStatsByCategory(req.user.id);
    return res.json(stats);
  } catch (error) {
    return next(error);
  }
}

async function statsByType(req, res, next) {
  try {
    const stats = await Expense.getStatsByType(req.user.id);
    return res.json(stats);
  } catch (error) {
    return next(error);
  }
}

async function monthlyStats(req, res, next) {
  try {
    const stats = await Expense.getMonthlyStats(req.user.id);
    return res.json(stats);
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  addExpense,
  getExpenses,
  updateExpense,
  deleteExpense,
  statsByCategory,
  statsByType,
  monthlyStats,
};
