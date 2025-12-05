const express = require('express');
const controller = require('../controllers/categoryController');

const router = express.Router();

router.get('/', controller.getAll);
router.get('/stats/breakdown', controller.getAll);
router.get('/item/:id', controller.getOne);
router.get('/:type', controller.getByType);
router.post('/', controller.create);
router.put('/:id', controller.update);
router.delete('/:id', controller.remove);
router.post('/:id/subcategories', controller.addSubcategory);
router.delete('/:id/subcategories/:subId', controller.removeSubcategory);

module.exports = router;
