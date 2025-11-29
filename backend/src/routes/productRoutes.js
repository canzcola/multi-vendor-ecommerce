// backend/src/routes/productRoutes.js

import express from 'express';
const router = express.Router();
import {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
    createProductReview,
    getTopProducts,
    getBestsellers,
    getUniqueBrands,
} from '../controllers/productController.js';

// 🔑 استيراد دوال الـ Middleware
import { protect, authorizeAdmin } from '../middleware/authMiddleware.js'; 

// المسارات العامة (بدون حماية) والمحمية للمدير
router.route('/')
    // 🔑 GET /api/products: يجلب جميع المنتجات ويدعم الفلترة (category)
    .get(getProducts)
    // 🔑 POST /api/products: إنشاء منتج جديد (مدير فقط)
    .post(protect, authorizeAdmin, createProduct); 

// مسارات جلب البيانات المحددة
router.get('/top', getTopProducts);
router.get('/bestsellers', getBestsellers); 
router.get('/uniquebrands', getUniqueBrands); 


// المسارات التي تعتمد على ID المنتج
router.route('/:id')
    // 🔑 GET /api/products/:id: جلب منتج واحد
    .get(getProductById)
    // 🔑 PUT /api/products/:id: تحديث منتج (مدير فقط)
    .put(protect, authorizeAdmin, updateProduct)
    // 🔑 DELETE /api/products/:id: حذف منتج (مدير فقط)
    .delete(protect, authorizeAdmin, deleteProduct);

// مسار إنشاء المراجعة/التقييم
router.route('/:id/reviews').post(protect, createProductReview);

export default router;
