import { v4 as uuid } from 'uuid';
import { dataStore } from './dataStore.js';
import { Category } from './Category.js';

const parseAmount = (value) => {
  const amount = Number(value);
  if (Number.isNaN(amount) || amount <= 0) throw new Error('Amount must be a positive number');
  return amount;
};

export class Expense {
  static create({ userId, amount, categoryId, subcategoryId, description = '', date = new Date().toISOString() }) {
    const normalizedAmount = parseAmount(amount);
    const category = Category.find(categoryId);
    if (!category) throw new Error('Category not found');
    if (subcategoryId) {
      const hasSub = category.subcategories.some((sub) => sub.id === subcategoryId);
      if (!hasSub) throw new Error('Subcategory not found');
    }

    const record = {
      id: uuid(),
      userId,
      amount: normalizedAmount,
      categoryId,
      subcategoryId,
      description,
      date,
    };
    dataStore.expenses.push(record);
    return record;
  }

  static forUser(userId) {
    return dataStore.expenses.filter((exp) => exp.userId === userId);
  }

  static findById(id, userId) {
    return dataStore.expenses.find((exp) => exp.id === id && exp.userId === userId);
  }

  static update(id, userId, changes) {
    const expense = this.findById(id, userId);
    if (!expense) return null;
    const updates = { ...changes };
    if (updates.amount !== undefined) updates.amount = parseAmount(updates.amount);
    if (updates.categoryId) {
      const category = Category.find(updates.categoryId);
      if (!category) throw new Error('Category not found');
    }
    Object.assign(expense, updates);
    return expense;
  }

  static remove(id, userId) {
    const index = dataStore.expenses.findIndex((exp) => exp.id === id && exp.userId === userId);
    if (index === -1) return false;
    dataStore.expenses.splice(index, 1);
    return true;
  }
}
