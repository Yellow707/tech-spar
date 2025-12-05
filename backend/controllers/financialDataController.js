import { dataStore } from '../models/dataStore.js';

export const getFinancialData = (req, res) => {
  const record = dataStore.financialData.get(req.user.id) || {
    monthlyIncome: 0,
    mandatoryExpenses: 0,
    desiredExpenses: 0,
  };
  const savings = Math.max(record.monthlyIncome - record.mandatoryExpenses - record.desiredExpenses, 0);
  res.json({ ...record, savings });
};

export const updateFinancialData = (req, res) => {
  const { monthlyIncome = 0, mandatoryExpenses = 0, desiredExpenses = 0 } = req.body;
  const needsPercent = monthlyIncome ? Math.round((mandatoryExpenses / monthlyIncome) * 100) : 0;
  const wantsPercent = monthlyIncome ? Math.round((desiredExpenses / monthlyIncome) * 100) : 0;
  const savings = Math.max(monthlyIncome - mandatoryExpenses - desiredExpenses, 0);
  dataStore.financialData.set(req.user.id, {
    monthlyIncome,
    mandatoryExpenses,
    desiredExpenses,
    needsPercent,
    wantsPercent,
    savings,
  });
  res.json({ monthlyIncome, mandatoryExpenses, desiredExpenses, needsPercent, wantsPercent, savings });
};
