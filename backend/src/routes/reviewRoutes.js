/**
 * @fileoverview مسارات إدارة التقييمات المنفصلة (Review Routes)
 * للحذف والتعديل (إذا لزم الأمر).
 */
import express from 'express';
import { deleteReview } from '../controllers/reviewController.js';
import { protect } from '../middleware/auth-middleware.js';

const router = express.Router();

// DELETE /api/v1/reviews/:id (يتطلب مصادقة)
router.route('/:id')
  .delete(protect, deleteReview);

export default router;
