import { Expense } from '../models/Expense.js';
import { Category } from '../models/Category.js';

const matchesFilter = (expense, query) => {
  const category = Category.find(expense.categoryId);
  if (query.type && category?.type !== query.type) return false;
  if (query.category && expense.categoryId !== query.category) return false;
  if (query.subcategory && expense.subcategoryId !== query.subcategory) return false;
  if (query.search && !expense.description?.toLowerCase().includes(query.search.toLowerCase())) return false;
  if (query.month) {
    const month = expense.date.slice(0, 7);
    if (month !== query.month) return false;
  }
  if (query.from) {
    if (new Date(expense.date) < new Date(query.from)) return false;
  }
  if (query.to) {
    if (new Date(expense.date) > new Date(query.to)) return false;
  }
  return true;
};

export const addExpense = (req, res) => {
  try {
    const expense = Expense.create({ ...req.body, userId: req.user.id });
    res.status(201).json(expense);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getExpenses = (req, res) => {
  const userExpenses = Expense.forUser(req.user.id);
  const filtered = userExpenses.filter((exp) => matchesFilter(exp, req.query));
  res.json(filtered);
};

export const updateExpense = (req, res) => {
  try {
    const updated = Expense.update(req.params.id, req.user.id, req.body);
    if (!updated) return res.status(404).json({ message: 'Expense not found' });
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteExpense = (req, res) => {
  const removed = Expense.remove(req.params.id, req.user.id);
  if (!removed) return res.status(404).json({ message: 'Expense not found' });
  res.json({ message: 'Expense removed' });
};

const sumBy = (items, keyFn) => {
  const totals = {};
  items.forEach((item) => {
    const key = keyFn(item);
    totals[key] = (totals[key] || 0) + Number(item.amount || 0);
  });
  return totals;
};

export const statsByCategory = (req, res) => {
  const expenses = Expense.forUser(req.user.id);
  const totals = sumBy(expenses, (item) => item.categoryId);
  const result = Object.entries(totals).map(([categoryId, total]) => {
    const meta = Category.find(categoryId);
    return { categoryId, categoryName: meta?.name || categoryId, type: meta?.type, total };
  });
  res.json(result);
};

export const statsByType = (req, res) => {
  const expenses = Expense.forUser(req.user.id);
  const totals = sumBy(expenses, (item) => Category.find(item.categoryId)?.type || 'unknown');
  res.json(totals);
};

export const statsMonthly = (req, res) => {
  const expenses = Expense.forUser(req.user.id);
  const totals = sumBy(expenses, (item) => item.date.slice(0, 7));
  res.json(totals);
};
