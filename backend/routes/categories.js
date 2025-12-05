import express from 'express';
import { authenticate } from '../middleware/auth.js';
import {
  addSubcategory,
  allocation,
  breakdown,
  createCategory,
  deleteCategory,
  deleteSubcategory,
  editCategory,
  getCategory,
  listByType,
  listCategories,
} from '../controllers/categoryController.js';

const router = express.Router();

router.use(authenticate);
router.get('/', listCategories);
router.get('/stats/breakdown', breakdown);
router.get('/stats/allocation', allocation);
router.get('/detail/:id', getCategory);
router.get('/:type', listByType);
router.post('/', createCategory);
router.put('/:id', editCategory);
router.delete('/:id', deleteCategory);
router.post('/:id/subcategories', addSubcategory);
router.delete('/:id/subcategories/:subId', deleteSubcategory);

export default router;
