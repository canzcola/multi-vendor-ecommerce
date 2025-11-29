/**
 * @fileoverview نموذج بيانات العمولات (Commission Model)
 * لتسجيل كل عمولة مكتسبة من قبل المسوّقين.
 */
import mongoose from 'mongoose';

const commissionSchema = new mongoose.Schema({
  // العلاقة بالمسوّق
  affiliate: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Affiliate',
    required: true
  },
  
  // العلاقة بالطلب الذي ولّد العمولة
  order: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order',
    required: true
  },
  
  // العلاقة بالمنتج (اختياري)
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
  },

  // تفاصيل العمولة
  amount: {
    type: Number,
    required: true,
    min: 0
  },
  rate: { // النسبة المئوية المطبقة
    type: Number,
    required: true
  },

  // حالة العمولة
  status: {
    type: String,
    enum: ['pending', 'approved', 'paid', 'reversed'],
    default: 'pending' // pending حتى يتم تسليم الطلب
  },
  
  // تاريخ دفع العمولة
  paidAt: Date,

}, {
  timestamps: true
});

const Commission = mongoose.model('Commission', commissionSchema);

export default Commission;
