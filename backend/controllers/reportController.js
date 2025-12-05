const Expense = require('../models/Expense');
const Goal = require('../models/Goal');
const FinancialData = require('../models/FinancialData');

async function monthlyReport(req, res, next) {
  try {
    const byCategory = await Expense.getStatsByCategory(req.user.id);
    const byType = await Expense.getStatsByType(req.user.id);
    const monthly = await Expense.getMonthlyStats(req.user.id);
    return res.json({ byCategory, byType, monthly });
  } catch (error) {
    return next(error);
  }
}

async function categoryBreakdown(req, res, next) {
  try {
    const byCategory = await Expense.getStatsByCategory(req.user.id);
    return res.json(byCategory);
  } catch (error) {
    return next(error);
  }
}

async function typeBreakdown(req, res, next) {
  try {
    const byType = await Expense.getStatsByType(req.user.id);
    return res.json(byType);
  } catch (error) {
    return next(error);
  }
}

async function budgetCompliance(req, res, next) {
  try {
    const byType = await Expense.getStatsByType(req.user.id);
    const totals = byType.reduce((acc, row) => acc + Number(row.total), 0);
    const target = { needs: 0.5, wants: 0.3, savings: 0.2 };
    const breakdown = byType.map((row) => ({
      type: row.type,
      total: Number(row.total),
      actualShare: totals ? Number(row.total) / totals : 0,
      targetShare: target[row.type] ?? null,
    }));
    return res.json({ total: totals, breakdown });
  } catch (error) {
    return next(error);
  }
}

async function goalsForecast(req, res, next) {
  try {
    const goals = await Goal.getGoals(req.user.id);
    const forecast = goals.map((goal) => {
      const remaining = goal.target_amount - goal.current_amount;
      const monthsLeft = goal.deadline ? Math.max(1, Math.ceil((new Date(goal.deadline) - new Date()) / (1000 * 60 * 60 * 24 * 30))) : null;
      const suggestedMonthly = monthsLeft ? remaining / monthsLeft : null;
      return {
        id: goal.id,
        name: goal.name,
        targetAmount: goal.target_amount,
        currentAmount: goal.current_amount,
        deadline: goal.deadline,
        remaining,
        suggestedMonthly,
      };
    });
    return res.json(forecast);
  } catch (error) {
    return next(error);
  }
}

async function trends(req, res, next) {
  try {
    const monthly = await Expense.getMonthlyStats(req.user.id);
    return res.json(monthly);
  } catch (error) {
    return next(error);
  }
}

async function typeAllocation(req, res, next) {
  try {
    const { month } = req.query;
    const incomeRow = month ? await FinancialData.getFinancialData(req.user.id, month) : null;
    const byType = await Expense.getStatsByType(req.user.id);
    const income = incomeRow?.income || null;
    const allocation = byType.map((row) => ({
      type: row.type,
      total: Number(row.total),
      income,
      percentOfIncome: income ? Number(row.total) / income : null,
    }));
    return res.json({ income, allocation });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  monthlyReport,
  categoryBreakdown,
  typeBreakdown,
  budgetCompliance,
  goalsForecast,
  trends,
  typeAllocation,
};
