import bcrypt from 'bcryptjs';
import { v4 as uuid } from 'uuid';
import { dataStore } from './dataStore.js';

export class User {
  static create({ email, password }) {
    const normalizedEmail = (email || '').toLowerCase();
    if (!normalizedEmail || !password) throw new Error('Email and password required');
    const existing = dataStore.users.find((user) => user.email === normalizedEmail);
    if (existing) throw new Error('User already exists');
    const hashed = bcrypt.hashSync(password, 10);
    const record = { id: uuid(), email: normalizedEmail, password: hashed };
    dataStore.users.push(record);
    return record;
  }

  static findByEmail(email) {
    return dataStore.users.find((user) => user.email === (email || '').toLowerCase());
  }

  static verifyPassword(user, password) {
    if (!user) return false;
    return bcrypt.compareSync(password, user.password);
  }

  static updatePassword(user, newPassword) {
    if (!newPassword) throw new Error('Password required');
    user.password = bcrypt.hashSync(newPassword, 10);
    return user;
  }
}
