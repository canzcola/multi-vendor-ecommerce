/**
 * @fileoverview نموذج بيانات الدفعة (Payment Model)
 * لتسجيل تفاصيل كل عملية دفع.
 */
import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema({
  // العلاقة بالطلب (One-to-One)
  order: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order',
    required: [true, 'يجب ربط الدفعة بطلب'],
    unique: true 
  },
  
  // العلاقة بالعميل
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },

  // معلومات الدفع
  transactionId: {
    type: String,
    required: [true, 'يجب توفير رقم مرجع المعاملة (Transaction ID)'],
    unique: true
  },
  paymentMethod: {
    type: String,
    enum: ['Stripe', 'PayPal', 'CashOnDelivery'],
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  currency: {
    type: String,
    default: 'USD'
  },
  status: {
    type: String,
    enum: ['succeeded', 'failed', 'pending', 'refunded'],
    default: 'pending'
  },
  
  // بيانات مزود الدفع (مثلاً: Stripe charge ID)
  paymentProviderData: Object,
  
}, {
  timestamps: true
});

const Payment = mongoose.model('Payment', paymentSchema);

export default Payment;
