const express = require('express');
const controller = require('../controllers/goalController');

const router = express.Router();

router.post('/', controller.createGoal);
router.get('/', controller.getGoals);
router.put('/:id', controller.updateGoal);
router.delete('/:id', controller.deleteGoal);
router.post('/:id/add-amount', controller.addAmount);

module.exports = router;
