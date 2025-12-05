import { v4 as uuid } from 'uuid';
import { dataStore, getAllCategories } from '../models/dataStore.js';

const matchesFilter = (expense, query) => {
  const categories = getAllCategories();
  const category = categories.find((cat) => cat.id === expense.categoryId);
  const subcategory = category?.subcategories.find((sub) => sub.id === expense.subcategoryId);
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
  const { amount, categoryId, subcategoryId, description = '', date = new Date().toISOString() } = req.body;
  if (!amount || !categoryId) return res.status(400).json({ message: 'Amount and category required' });
  const expense = {
    id: uuid(),
    userId: req.user.id,
    amount: Number(amount),
    categoryId,
    subcategoryId,
    description,
    date,
  };
  dataStore.expenses.push(expense);
  res.status(201).json(expense);
};

export const getExpenses = (req, res) => {
  const userExpenses = dataStore.expenses.filter((exp) => exp.userId === req.user.id);
  const filtered = userExpenses.filter((exp) => matchesFilter(exp, req.query));
  res.json(filtered);
};

export const updateExpense = (req, res) => {
  const expense = dataStore.expenses.find((exp) => exp.id === req.params.id && exp.userId === req.user.id);
  if (!expense) return res.status(404).json({ message: 'Expense not found' });
  Object.assign(expense, req.body);
  res.json(expense);
};

export const deleteExpense = (req, res) => {
  const index = dataStore.expenses.findIndex((exp) => exp.id === req.params.id && exp.userId === req.user.id);
  if (index === -1) return res.status(404).json({ message: 'Expense not found' });
  dataStore.expenses.splice(index, 1);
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
  const categories = getAllCategories();
  const expenses = dataStore.expenses.filter((exp) => exp.userId === req.user.id);
  const totals = sumBy(expenses, (item) => item.categoryId);
  const result = Object.entries(totals).map(([categoryId, total]) => {
    const meta = categories.find((cat) => cat.id === categoryId);
    return { categoryId, categoryName: meta?.name || categoryId, type: meta?.type, total };
  });
  res.json(result);
};

export const statsByType = (req, res) => {
  const categories = getAllCategories();
  const expenses = dataStore.expenses.filter((exp) => exp.userId === req.user.id);
  const totals = sumBy(expenses, (item) => categories.find((cat) => cat.id === item.categoryId)?.type || 'unknown');
  res.json(totals);
};

export const statsMonthly = (req, res) => {
  const expenses = dataStore.expenses.filter((exp) => exp.userId === req.user.id);
  const totals = sumBy(expenses, (item) => item.date.slice(0, 7));
  res.json(totals);
};
