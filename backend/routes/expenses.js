const express = require('express');
const controller = require('../controllers/expenseController');

const router = express.Router();

router.post('/', controller.addExpense);
router.get('/', controller.getExpenses);
router.put('/:id', controller.updateExpense);
router.delete('/:id', controller.deleteExpense);
router.get('/stats/by-category', controller.statsByCategory);
router.get('/stats/by-type', controller.statsByType);
router.get('/stats/monthly', controller.monthlyStats);

module.exports = router;
