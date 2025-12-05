import { addCategory, getAllCategories, removeCategory, updateCategory } from './dataStore.js';

export class Category {
  static all() {
    return getAllCategories();
  }

  static find(id) {
    return this.all().find((cat) => cat.id === id);
  }

  static create(payload) {
    return addCategory({ ...payload, canDelete: payload.canDelete ?? true });
  }

  static update(id, changes) {
    const existing = this.find(id);
    if (!existing) return null;
    if (existing.canDelete === false && changes.isActive === false) {
      throw new Error('Default categories cannot be disabled');
    }
    return updateCategory(id, changes);
  }

  static delete(id) {
    const existing = this.find(id);
    if (!existing || existing.canDelete === false) return false;
    return removeCategory(id);
  }
}
