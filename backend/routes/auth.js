const express = require('express');
const authMiddleware = require('../middleware/auth');
const controller = require('../controllers/authController');

const router = express.Router();

router.post('/register', controller.register);
router.post('/login', controller.login);
router.post('/logout', authMiddleware, controller.logout);
router.post('/reset-password', controller.resetPassword);
router.get('/verify', authMiddleware, controller.verify);

module.exports = router;
