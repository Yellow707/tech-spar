const express = require('express');
const controller = require('../controllers/financialDataController');

const router = express.Router();

router.get('/', controller.getFinancialData);
router.put('/', controller.updateFinancialData);

module.exports = router;
