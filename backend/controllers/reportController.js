import { Expense } from '../models/Expense.js';
import { Category } from '../models/Category.js';
import { dataStore } from '../models/dataStore.js';

export const summary = (req, res) => {
  const categories = Category.all();
  const expenses = Expense.forUser(req.user.id);
  const income = dataStore.financialData.get(req.user.id)?.monthlyIncome || 0;
  const byType = expenses.reduce((acc, exp) => {
    const type = categories.find((cat) => cat.id === exp.categoryId)?.type || 'unknown';
    acc[type] = (acc[type] || 0) + Number(exp.amount || 0);
    return acc;
  }, {});
  res.json({ income, expensesByType: byType, totalExpenses: expenses.reduce((s, e) => s + Number(e.amount || 0), 0) });
};

export const trends = (req, res) => {
  const expenses = Expense.forUser(req.user.id);
  const monthly = expenses.reduce((acc, exp) => {
    const month = exp.date.slice(0, 7);
    acc[month] = (acc[month] || 0) + Number(exp.amount || 0);
    return acc;
  }, {});
  res.json({ monthly });
};
