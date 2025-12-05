const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');
const authMiddleware = require('./middleware/auth');
const errorHandler = require('./middleware/errorHandler');

dotenv.config();

const app = express();

app.use(cors({ origin: process.env.CORS_ORIGIN?.split(',') || '*', credentials: true }));
app.use(express.json());
app.use(morgan('dev'));

app.get('/health', (req, res) => res.json({ status: 'ok', env: process.env.NODE_ENV || 'development' }));

// Public routes
app.use('/api/auth', require('./routes/auth'));

// Protected routes
app.use('/api/categories', authMiddleware, require('./routes/categories'));
app.use('/api/expenses', authMiddleware, require('./routes/expenses'));
app.use('/api/goals', authMiddleware, require('./routes/goals'));
app.use('/api/reports', authMiddleware, require('./routes/reports'));
app.use('/api/data', authMiddleware, require('./routes/data'));
app.use('/api/financial-data', authMiddleware, require('./routes/financialData'));

// 404 handler
app.use((req, res) => res.status(404).json({ message: 'Not found' }));

app.use(errorHandler);

module.exports = app;
