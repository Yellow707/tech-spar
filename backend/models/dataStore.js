import { initDatabase } from '../config/database.js';
import { defaultCategories } from '../config/categories.js';
import { v4 as uuid } from 'uuid';

const database = initDatabase();

// Seed default categories on startup
const seededCategories = defaultCategories.map((category) => ({
  ...category,
  subcategories: category.subcategories.map((sub) => ({ ...sub, id: sub.id || uuid() })),
}));

let customCategories = [];

export const getAllCategories = () => [...seededCategories, ...customCategories];
export const addCategory = (payload) => {
  const record = {
    ...payload,
    id: payload.id || uuid(),
    isActive: payload.isActive ?? true,
    canDelete: payload.canDelete ?? true,
    subcategories: (payload.subcategories || []).map((sub) => ({
      ...sub,
      id: sub.id || uuid(),
    })),
  };
  customCategories.push(record);
  return record;
};

export const updateCategory = (id, changes) => {
  const list = getAllCategories();
  const index = list.findIndex((cat) => cat.id === id);
  if (index === -1) return null;
  const target = index < seededCategories.length ? seededCategories[index] : customCategories[index - seededCategories.length];
  Object.assign(target, changes);
  return target;
};

export const removeCategory = (id) => {
  const index = customCategories.findIndex((cat) => cat.id === id);
  if (index !== -1) {
    customCategories.splice(index, 1);
    return true;
  }
  return false;
};

export const dataStore = database;

export const resetStore = () => {
  database.users.length = 0;
  database.expenses.length = 0;
  database.goals.length = 0;
  database.financialData.clear();
  customCategories = [];
};
