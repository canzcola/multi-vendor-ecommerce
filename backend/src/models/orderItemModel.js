/**
 * @fileoverview نموذج تفاصيل المنتج في الطلب (OrderItem Model)
 * لتخزين المنتجات الفعلية داخل كل طلب.
 */
import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema({
  // العلاقة بالطلب
  order: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order',
    required: true
  },
  
  // المنتج الذي تم طلبه
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  
  // البائع الذي باع المنتج
  vendor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Vendor',
    required: true
  },

  // لقطة معلومات المنتج وقت الطلب
  name: String,
  price: Number,
  quantity: {
    type: Number,
    required: true,
    min: 1
  },
  
  // السعر الإجمالي للعنصر (السعر * الكمية)
  subtotal: {
    type: Number,
    required: true
  }

}, {
  timestamps: true
});

const OrderItem = mongoose.model('OrderItem', orderItemSchema);

export default OrderItem;
