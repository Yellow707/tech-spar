import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import { dataStore } from '../models/dataStore.js';

dotenv.config();

const tokenForUser = (user) =>
  jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '12h' });

export const register = (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: 'Email and password required' });
  const existing = dataStore.users.find((user) => user.email === email);
  if (existing) return res.status(409).json({ message: 'User already exists' });
  const hashed = bcrypt.hashSync(password, 10);
  const newUser = { id: dataStore.users.length + 1, email, password: hashed };
  dataStore.users.push(newUser);
  const token = tokenForUser(newUser);
  res.status(201).json({ token, user: { id: newUser.id, email: newUser.email } });
};

export const login = (req, res) => {
  const { email, password } = req.body;
  const user = dataStore.users.find((record) => record.email === email);
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });
  const valid = bcrypt.compareSync(password, user.password);
  if (!valid) return res.status(401).json({ message: 'Invalid credentials' });
  const token = tokenForUser(user);
  res.json({ token, user: { id: user.id, email: user.email } });
};

export const logout = (_req, res) => res.json({ message: 'Logged out' });

export const resetPassword = (req, res) => {
  const { email, newPassword } = req.body;
  const user = dataStore.users.find((record) => record.email === email);
  if (!user) return res.status(404).json({ message: 'User not found' });
  user.password = bcrypt.hashSync(newPassword, 10);
  res.json({ message: 'Password reset' });
};

export const verify = (req, res) => {
  res.json({ user: req.user });
};
