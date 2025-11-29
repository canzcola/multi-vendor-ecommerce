/**
 * @fileoverview مسارات إدارة التصنيفات (Category Routes)
 */
import express from 'express';
import { 
  createCategory,
  getCategories,
  getCategoryById,
  updateCategory,
  deleteCategory
} from '../controllers/categoryController.js';
import { protect, restrictTo } from '../middleware/auth-middleware.js';

const router = express.Router();

// المسارات التي لا تتطلب مصادقة (القراءة)
router.route('/')
  .get(getCategories);

router.route('/:id')
  .get(getCategoryById);

// المسارات المحمية التي تتطلب دور المسؤول (Admin)
router.use(protect, restrictTo('admin')); // تطبيق الحماية على جميع المسارات التالية

router.route('/')
  .post(createCategory); // POST /api/v1/categories

router.route('/:id')
  .put(updateCategory)    // PUT /api/v1/categories/:id
  .delete(deleteCategory); // DELETE /api/v1/categories/:id

export default router;
