import express from 'express';
import { authenticate } from '../middleware/auth.js';
import { addSaving, createGoal, deleteGoal, listGoals, updateGoal } from '../controllers/goalController.js';

const router = express.Router();

router.use(authenticate);
router.post('/', createGoal);
router.get('/', listGoals);
router.put('/:id', updateGoal);
router.delete('/:id', deleteGoal);
router.post('/:id/save', addSaving);

export default router;
