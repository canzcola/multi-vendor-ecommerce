/**
 * @fileoverview نموذج بيانات التقييم (Review Model)
 * لتخزين تقييمات العملاء للمنتجات.
 */
import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
  review: {
    type: String,
    required: [true, 'لا يمكن أن يكون التقييم فارغاً']
  },
  rating: {
    type: Number,
    min: 1,
    max: 5,
    required: [true, 'يجب توفير قيمة التقييم']
  },
  
  // العلاقة بالمنتج
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: [true, 'يجب ربط التقييم بمنتج']
  },
  
  // العلاقة بالمستخدم الذي قام بالتقييم
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'يجب ربط التقييم بالمستخدم']
  }
}, {
  timestamps: true,
  // لضمان أن كل مستخدم يقيم نفس المنتج مرة واحدة فقط
  indexes: [{ unique: true, fields: ['product', 'user'] }] 
});

const Review = mongoose.model('Review', reviewSchema);

export default Review;
