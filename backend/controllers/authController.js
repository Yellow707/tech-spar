const bcrypt = require('bcryptjs');
const { v4: uuid } = require('uuid');
const User = require('../models/User');
const { signUser, verifyToken } = require('../utils/jwt');

async function register(req, res, next) {
  try {
    const { email, password, firstName, lastName, currency = 'USD' } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const existing = await User.findByEmail(email);
    if (existing) {
      return res.status(409).json({ message: 'Email is already registered.' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.createUser({
      id: uuid(),
      email,
      passwordHash,
      firstName,
      lastName,
      currency,
    });

    const token = signUser(user);
    return res.status(201).json({ token, user });
  } catch (error) {
    return next(error);
  }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const user = await User.findByEmail(email);
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    const token = signUser(user);
    delete user.password;
    return res.json({ token, user });
  } catch (error) {
    return next(error);
  }
}

async function logout(req, res) {
  // Stateless JWT: client deletes token
  return res.json({ message: 'Logged out' });
}

async function verify(req, res) {
  const user = req.user;
  return res.json({ user });
}

async function resetPassword(req, res) {
  // Placeholder for SMTP integration
  return res.json({ message: 'Password reset request received.' });
}

module.exports = {
  register,
  login,
  logout,
  verify,
  resetPassword,
};
