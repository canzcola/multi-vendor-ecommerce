// backend/routes/adminRoutes.js

import express from 'express';
import { 
    getUsers, 
    deleteUser, 
    updateUserRole, 
    getAnalytics 
} from '../controllers/adminController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// 👥 مسارات إدارة المستخدمين
router.route('/users')
    .get(protect, admin, getUsers); // GET /api/admin/users

router.route('/users/:id')
    .put(protect, admin, updateUserRole) // PUT /api/admin/users/:id
    .delete(protect, admin, deleteUser); // DELETE /api/admin/users/:id

// 📈 مسارات التحليلات
router.route('/analytics/stats')
    .get(protect, admin, getAnalytics); // GET /api/admin/analytics/stats

// يمكن إضافة مسارات لإدارة المنتجات والطلبات على مستوى النظام بالكامل هنا:
// router.route('/orders').get(protect, admin, getOrders);

export default router;
