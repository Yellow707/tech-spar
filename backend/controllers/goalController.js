import { Goal } from '../models/Goal.js';

export const createGoal = (req, res) => {
  try {
    const goal = Goal.create({ ...req.body, userId: req.user.id });
    res.status(201).json(goal);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getGoals = (req, res) => {
  res.json(Goal.forUser(req.user.id));
};

export const updateGoal = (req, res) => {
  try {
    const goal = Goal.update(req.params.id, req.user.id, req.body);
    if (!goal) return res.status(404).json({ message: 'Goal not found' });
    res.json(goal);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteGoal = (req, res) => {
  const removed = Goal.remove(req.params.id, req.user.id);
  if (!removed) return res.status(404).json({ message: 'Goal not found' });
  res.json({ message: 'Goal removed' });
};
