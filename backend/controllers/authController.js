import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import { User } from '../models/User.js';

dotenv.config();

const tokenForUser = (user) =>
  jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '12h' });

export const register = (req, res) => {
  try {
    const user = User.create(req.body);
    const token = tokenForUser(user);
    res.status(201).json({ token, user: { id: user.id, email: user.email } });
  } catch (error) {
    const status = error.message === 'User already exists' ? 409 : 400;
    res.status(status).json({ message: error.message });
  }
};

export const login = (req, res) => {
  const { email, password } = req.body;
  const user = User.findByEmail(email);
  if (!User.verifyPassword(user, password)) return res.status(401).json({ message: 'Invalid credentials' });
  const token = tokenForUser(user);
  res.json({ token, user: { id: user.id, email: user.email } });
};

export const logout = (_req, res) => res.json({ message: 'Logged out' });

export const resetPassword = (req, res) => {
  try {
    const { email, newPassword } = req.body;
    const user = User.findByEmail(email);
    if (!user) return res.status(404).json({ message: 'User not found' });
    User.updatePassword(user, newPassword);
    res.json({ message: 'Password reset' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const verify = (req, res) => {
  res.json({ user: req.user });
};
