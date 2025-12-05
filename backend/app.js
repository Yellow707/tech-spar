import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import authRoutes from './routes/auth.js';
import expenseRoutes from './routes/expenses.js';
import goalRoutes from './routes/goals.js';
import reportRoutes from './routes/reports.js';
import categoryRoutes from './routes/categories.js';
import financialDataRoutes from './routes/financialData.js';
import { errorHandler } from './middleware/errorHandler.js';

dotenv.config();

const app = express();
app.use(express.json());
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || '*',
    credentials: true,
  })
);

app.use('/api/auth', authRoutes);
app.use('/api/expenses', expenseRoutes);
app.use('/api/goals', goalRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/financial-data', financialDataRoutes);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicDir = path.resolve(__dirname, '../frontend/public');
const srcDir = path.resolve(__dirname, '../frontend/src');
app.use(express.static(publicDir));
app.use('/src', express.static(srcDir));

app.get('/health', (_req, res) => res.json({ status: 'ok' }));
app.use(errorHandler);

export default app;
