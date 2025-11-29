// backend/src/routes/orderRoutes.js

import express from 'express';
const router = express.Router();
import { 
    addOrderItems, 
    getMyOrders, 
    getOrderById, 
    updateOrderToPaid, 
    updateOrderToDelivered, 
    getOrders 
} from '../controllers/orderController.js';

// 🔑 استيراد دوال الـ Middleware لحماية المسارات
import { protect, authorizeAdmin } from '../middleware/authMiddleware.js';


// 1. مسارات عامة/مستخدمين
router.route('/')
    .post(protect, addOrderItems) // إنشاء طلب جديد (يتطلب تسجيل الدخول)
    .get(protect, authorizeAdmin, getOrders); // جلب جميع الطلبات (خاص بالمدير)

// 2. مسارات المستخدم (جلب طلباتي)
router.route('/myorders').get(protect, getMyOrders);

// 3. مسار جلب طلب محدد (يجب أن يأتي قبل مسارات التحديث)
router.route('/:id').get(protect, getOrderById);

// 4. مسار تحديث حالة الدفع
router.route('/:id/pay').put(protect, updateOrderToPaid);

// 5. مسار تحديث حالة التسليم (خاص بالمدير)
router.route('/:id/deliver').put(protect, authorizeAdmin, updateOrderToDelivered);


export default router;
