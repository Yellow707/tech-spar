import express from 'express';
import { authenticate } from '../middleware/auth.js';
import { getFinancialData, updateFinancialData } from '../controllers/financialDataController.js';

const router = express.Router();

router.use(authenticate);
router.get('/', getFinancialData);
router.put('/', updateFinancialData);

export default router;
