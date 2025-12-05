const FinancialData = require('../models/FinancialData');

async function getFinancialData(req, res, next) {
  try {
    const { month } = req.query;
    if (!month) {
      return res.status(400).json({ message: 'month query param (YYYY-MM) is required' });
    }
    const data = await FinancialData.getFinancialData(req.user.id, month);
    return res.json(data || {});
  } catch (error) {
    return next(error);
  }
}

async function updateFinancialData(req, res, next) {
  try {
    const { monthYear, income } = req.body;
    if (!monthYear || income === undefined) {
      return res.status(400).json({ message: 'monthYear and income are required' });
    }
    const record = await FinancialData.upsertFinancialData(req.user.id, monthYear, income);
    return res.json(record);
  } catch (error) {
    return next(error);
  }
}

module.exports = { getFinancialData, updateFinancialData };
