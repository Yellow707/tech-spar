const { v4: uuid } = require('uuid');
const Goal = require('../models/Goal');

async function createGoal(req, res, next) {
  try {
    const goal = await Goal.createGoal({
      id: uuid(),
      userId: req.user.id,
      name: req.body.name,
      targetAmount: req.body.targetAmount,
      currentAmount: req.body.currentAmount || 0,
      deadline: req.body.deadline,
      categoryId: req.body.categoryId,
      priority: req.body.priority || 'medium',
    });
    return res.status(201).json(goal);
  } catch (error) {
    return next(error);
  }
}

async function getGoals(req, res, next) {
  try {
    const goals = await Goal.getGoals(req.user.id);
    return res.json(goals);
  } catch (error) {
    return next(error);
  }
}

async function updateGoal(req, res, next) {
  try {
    const updated = await Goal.updateGoal(req.params.id, req.user.id, req.body);
    if (!updated) return res.status(404).json({ message: 'Goal not found' });
    return res.json(updated);
  } catch (error) {
    return next(error);
  }
}

async function deleteGoal(req, res, next) {
  try {
    const deleted = await Goal.deleteGoal(req.params.id, req.user.id);
    if (!deleted) return res.status(404).json({ message: 'Goal not found' });
    return res.json({ id: deleted.id });
  } catch (error) {
    return next(error);
  }
}

async function addAmount(req, res, next) {
  try {
    const updated = await Goal.addAmount(req.params.id, req.user.id, req.body.amount || 0);
    if (!updated) return res.status(404).json({ message: 'Goal not found' });
    return res.json(updated);
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  createGoal,
  getGoals,
  updateGoal,
  deleteGoal,
  addAmount,
};
