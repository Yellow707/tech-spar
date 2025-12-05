import { v4 as uuid } from 'uuid';
import { dataStore } from './dataStore.js';

export class Goal {
  static create({ userId, name, targetAmount, deadline }) {
    if (!name || !targetAmount) throw new Error('Goal name and target amount required');
    const record = {
      id: uuid(),
      userId,
      name,
      targetAmount: Number(targetAmount),
      currentAmount: 0,
      deadline,
    };
    dataStore.goals.push(record);
    return record;
  }

  static forUser(userId) {
    return dataStore.goals.filter((goal) => goal.userId === userId);
  }

  static update(id, userId, changes) {
    const goal = dataStore.goals.find((g) => g.id === id && g.userId === userId);
    if (!goal) return null;
    const updates = { ...changes };
    if (updates.targetAmount !== undefined) updates.targetAmount = Number(updates.targetAmount);
    if (updates.currentAmount !== undefined) updates.currentAmount = Number(updates.currentAmount);
    Object.assign(goal, updates);
    return goal;
  }

  static remove(id, userId) {
    const index = dataStore.goals.findIndex((g) => g.id === id && g.userId === userId);
    if (index === -1) return false;
    dataStore.goals.splice(index, 1);
    return true;
  }
}
