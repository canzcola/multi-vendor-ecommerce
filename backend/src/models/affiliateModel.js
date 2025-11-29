/**
 * @fileoverview نموذج بيانات المسوّق بالعمولة (Affiliate Model)
 * لتخزين بيانات المسوّقين بالعمولة وحالتهم.
 */
import mongoose from 'mongoose';

const affiliateSchema = new mongoose.Schema({
  // العلاقة: ربط المسوّق بنموذج المستخدم
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'يجب ربط المسوّق بحساب مستخدم'],
    unique: true // لضمان علاقة One-to-One
  },

  // رابط التتبع الفريد الخاص بالمسوّق
  trackingCode: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    uppercase: true
  },

  // إجمالي الإحصائيات (تُحدث تلقائياً)
  totalReferrals: {
    type: Number,
    default: 0
  },
  totalCommissionEarned: {
    type: Number,
    default: 0
  },
  pendingCommission: {
    type: Number,
    default: 0
  },

  // إعدادات العمولات
  commissionRate: {
    type: Number,
    default: 5 // نسبة مئوية افتراضية
  },

  // حالة الحساب
  status: {
    type: String,
    enum: ['active', 'suspended', 'pending'],
    default: 'pending'
  },

  // معلومات الدفع الخاصة بالمسوّق
  paymentMethod: {
    type: String,
    enum: ['bank', 'paypal', 'vodafone_cash'],
    required: [true, 'يجب تحديد طريقة الدفع']
  },
  paymentDetails: Object,

}, {
  timestamps: true
});

const Affiliate = mongoose.model('Affiliate', affiliateSchema);

export default Affiliate;
