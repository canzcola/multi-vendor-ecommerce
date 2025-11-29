// backend/routes/vendorRoutes.js
import express from 'express';
const router = express.Router();
import { 
    createVendorProduct, 
    getVendorProducts, 
    updateVendorProduct,
    deleteVendorProduct, // تم إضافتها للحذف
    getVendorOrders,
    getVendorDashboardStats,
    updateOrderItemDeliveryStatus // تم إضافتها لتحديث حالة التوصيل الجزئية
} from '../controllers/vendorController.js';
import { protect, vendor } from '../middleware/authMiddleware.js';

// مسارات لوحة التحكم والإحصائيات
router.route('/dashboard').get(protect, vendor, getVendorDashboardStats);

// مسارات إدارة المنتجات (قائمة، إنشاء)
router.route('/products')
  .post(protect, vendor, createVendorProduct)
  .get(protect, vendor, getVendorProducts); 

// مسارات المنتج الفردي (تعديل، حذف)
router.route('/products/:id')
  .put(protect, vendor, updateVendorProduct)
  .delete(protect, vendor, deleteVendorProduct); // مسار جديد للحذف

// مسارات إدارة الطلبات (قائمة)
router.route('/orders')
  .get(protect, vendor, getVendorOrders); 

// مسار تحديث حالة توصيل عنصر طلب معين
router.route('/orders/:orderId/items/:itemId')
  .put(protect, vendor, updateOrderItemDeliveryStatus);

export default router;
