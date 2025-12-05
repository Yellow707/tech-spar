import express from 'express';
import { authenticate } from '../middleware/auth.js';
import { summary, trends } from '../controllers/reportController.js';

const router = express.Router();

router.use(authenticate);
router.get('/summary', summary);
router.get('/trends', trends);

export default router;
