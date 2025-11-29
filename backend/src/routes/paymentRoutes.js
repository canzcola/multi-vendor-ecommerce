/**
 * @fileoverview مسارات إدارة الدفع (Payment Routes)
 */
import express from 'express';
import { 
  createStripeCheckoutSession, 
  stripeWebhookHandler 
} from '../controllers/paymentController.js';
import { protect } from '../middleware/auth-middleware.js';

const router = express.Router();

// 1. إنشاء جلسة الدفع (محمي للمصادق عليهم)
// POST /api/v1/payment/create-checkout-session/:orderId
router.route('/create-checkout-session/:orderId')
  .post(protect, createStripeCheckoutSession);

// 2. مسار Webhook (غير محمي بـ JWT، يتطلب raw body)
// POST /api/v1/payment/webhook
router.route('/webhook')
  .post(stripeWebhookHandler); // ملاحظة: هذا المسار يجب أن يعالج الـ raw body


export default router;
