/**
 * @fileoverview متحكم إدارة التقييمات (Review Controller)
 * يحتوي على دوال CRUD للمراجعات/التقييمات.
 */
import Review from '../models/reviewModel.js';
import Product from '../models/productModel.js'; // نحتاج للوصول للمنتج لتحديث التقييم
import asyncHandler from 'express-async-handler';

// الدالة المساعدة: تحديث متوسط تقييمات المنتج
const updateProductAverageRating = async (productId) => {
  const stats = await Review.aggregate([
    {
      $match: { product: productId } // مطابقة التقييمات للمنتج المحدد
    },
    {
      $group: {
        _id: '$product', // تجميع حسب الـ product ID
        nRating: { $sum: 1 }, // عدد التقييمات
        avgRating: { $avg: '$rating' } // متوسط التقييم
      }
    }
  ]);

  // تحديث نموذج المنتج
  if (stats.length > 0) {
    await Product.findByIdAndUpdate(productId, {
      ratingsAverage: stats[0].avgRating,
      ratingsQuantity: stats[0].nRating
    });
  } else {
    // إذا لم يعد هناك تقييمات، إعادة التقييم للصفر
    await Product.findByIdAndUpdate(productId, {
      ratingsAverage: 0,
      ratingsQuantity: 0
    });
  }
};


// =========================================================================

// 1. إنشاء تقييم جديد (Create Review) - للمصادق عليهم فقط
// المسار: POST /api/v1/products/:productId/reviews
const createReview = asyncHandler(async (req, res) => {
  // :productId يأتي من req.params (في مسارات المنتجات)
  const productId = req.params.productId;
  const { rating, review } = req.body;
  
  // 1. التحقق مما إذا كان المستخدم قد قيم المنتج بالفعل (لضمان تقييم واحد لكل مستخدم/منتج)
  const existingReview = await Review.findOne({ product: productId, user: req.user._id });

  if (existingReview) {
    res.status(400);
    throw new Error('لقد قمت بتقييم هذا المنتج مسبقاً.');
  }

  // 2. إنشاء التقييم
  const newReview = await Review.create({
    product: productId,
    user: req.user._id,
    rating,
    review
  });

  // 3. تحديث متوسط تقييم المنتج
  await updateProductAverageRating(newReview.product);

  res.status(201).json({
    success: true,
    message: 'تم إضافة التقييم بنجاح.',
    data: newReview
  });
});

// 2. جلب جميع التقييمات لمنتج محدد (Read Product Reviews) - عام
// المسار: GET /api/v1/products/:productId/reviews
const getProductReviews = asyncHandler(async (req, res) => {
  const reviews = await Review.find({ product: req.params.productId })
    .populate('user', 'firstName lastName'); // جلب اسم المستخدم الذي قام بالتقييم

  res.json({
    success: true,
    message: 'تم جلب تقييمات المنتج بنجاح.',
    data: reviews,
    totalCount: reviews.length
  });
});

// 3. حذف تقييم (Delete Review) - للمسؤول أو مالك التقييم
// المسار: DELETE /api/v1/reviews/:id
const deleteReview = asyncHandler(async (req, res) => {
  const review = await Review.findById(req.params.id);

  if (!review) {
    res.status(404);
    throw new Error('التقييم غير موجود.');
  }

  // التحقق من الصلاحيات: يجب أن يكون المستخدم هو مالك التقييم أو مسؤول النظام
  const isOwner = review.user.toString() === req.user._id.toString();
  const isAdmin = req.user.role === 'admin';

  if (!isOwner && !isAdmin) {
    res.status(403);
    throw new Error('غير مصرح به. لا تملك صلاحية حذف هذا التقييم.');
  }

  // حفظ الـ ID المنتج قبل حذف التقييم
  const productId = review.product; 

  await Review.deleteOne({ _id: req.params.id });

  // تحديث متوسط تقييم المنتج بعد الحذف
  await updateProductAverageRating(productId);

  res.json({
    success: true,
    message: 'تم حذف التقييم بنجاح.',
    data: null
  });
});

export {
  createReview,
  getProductReviews,
  deleteReview,
};
