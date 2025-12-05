const express = require('express');
const controller = require('../controllers/reportController');

const router = express.Router();

router.get('/monthly', controller.monthlyReport);
router.get('/category-breakdown', controller.categoryBreakdown);
router.get('/type-breakdown', controller.typeBreakdown);
router.get('/budget-compliance', controller.budgetCompliance);
router.get('/goals-forecast', controller.goalsForecast);
router.get('/trends', controller.trends);
router.get('/type-allocation', controller.typeAllocation);

module.exports = router;
