import { v4 as uuid } from 'uuid';
import { dataStore } from '../models/dataStore.js';

export const createGoal = (req, res) => {
  const { name, targetAmount, months } = req.body;
  if (!name || !targetAmount) return res.status(400).json({ message: 'Name and target amount required' });
  const goal = {
    id: uuid(),
    userId: req.user.id,
    name,
    targetAmount: Number(targetAmount),
    months: Number(months) || 0,
    savedAmount: 0,
  };
  dataStore.goals.push(goal);
  res.status(201).json(goal);
};

export const listGoals = (req, res) => {
  const goals = dataStore.goals.filter((goal) => goal.userId === req.user.id);
  res.json(goals);
};

export const updateGoal = (req, res) => {
  const goal = dataStore.goals.find((record) => record.id === req.params.id && record.userId === req.user.id);
  if (!goal) return res.status(404).json({ message: 'Goal not found' });
  Object.assign(goal, req.body);
  res.json(goal);
};

export const deleteGoal = (req, res) => {
  const index = dataStore.goals.findIndex((record) => record.id === req.params.id && record.userId === req.user.id);
  if (index === -1) return res.status(404).json({ message: 'Goal not found' });
  dataStore.goals.splice(index, 1);
  res.json({ message: 'Goal removed' });
};

export const addSaving = (req, res) => {
  const goal = dataStore.goals.find((record) => record.id === req.params.id && record.userId === req.user.id);
  if (!goal) return res.status(404).json({ message: 'Goal not found' });
  goal.savedAmount += Number(req.body.amount || 0);
  res.json(goal);
};
