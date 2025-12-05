import express from 'express';
import { authenticate } from '../middleware/auth.js';
import {
  addExpense,
  deleteExpense,
  getExpenses,
  statsByCategory,
  statsByType,
  statsMonthly,
  updateExpense,
} from '../controllers/expenseController.js';

const router = express.Router();

router.use(authenticate);
router.post('/', addExpense);
router.get('/', getExpenses);
router.get('/stats/by-category', statsByCategory);
router.get('/stats/by-type', statsByType);
router.get('/stats/monthly', statsMonthly);
router.put('/:id', updateExpense);
router.delete('/:id', deleteExpense);

export default router;
