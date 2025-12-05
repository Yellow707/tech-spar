import { api } from './api.js';

export const fetchCategories = async () => {
  const categories = await api.categories.list();
  return categories.filter((cat) => cat.isActive !== false);
};
