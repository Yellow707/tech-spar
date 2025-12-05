import express from 'express';
import { authenticate } from '../middleware/auth.js';
import { login, logout, register, resetPassword, verify } from '../controllers/authController.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/logout', authenticate, logout);
router.post('/reset-password', resetPassword);
router.get('/verify', authenticate, verify);

export default router;
