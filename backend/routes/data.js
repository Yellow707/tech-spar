const express = require('express');
const controller = require('../controllers/dataController');

const router = express.Router();

router.get('/export', controller.exportJson);
router.get('/export-csv', controller.exportCsv);
router.post('/import', controller.importJson);

module.exports = router;
