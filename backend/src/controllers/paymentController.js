/**
 * @fileoverview متحكم إدارة الدفع (Payment Controller) - تكامل Stripe
 */
import asyncHandler from 'express-async-handler';
import Order from '../models/orderModel.js';
import Stripe from 'stripe'; // نحتاج لتثبيت stripe

// تهيئة Stripe باستخدام المفتاح السري من متغيرات البيئة
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY); 

// =========================================================================

// 1. إنشاء جلسة دفع جديدة (لـ Stripe Checkout)
// المسار: POST /api/v1/payment/create-checkout-session/:orderId
const createStripeCheckoutSession = asyncHandler(async (req, res) => {
  const orderId = req.params.orderId;

  // 1. جلب بيانات الطلب من قاعدة البيانات
  const order = await Order.findById(orderId);

  if (!order) {
    res.status(404);
    throw new Error('الطلب غير موجود.');
  }

  // 2. التحقق من أن الطلب لم يتم دفعه مسبقاً
  if (order.isPaid) {
    res.status(400);
    throw new Error('تم دفع هذا الطلب مسبقاً.');
  }

  // 3. تحويل المبلغ الكلي إلى أصغر وحدة عملة (مثلاً، سنت للدولار)
  const amountInCents = Math.round(order.totalPrice * 100);

  // 4. إعداد عناصر سلة التسوق لجلسة Stripe
  const lineItems = order.orderItems.map(item => ({
    price_data: {
      currency: 'usd', // افترضنا استخدام الدولار. يمكنك جعله ديناميكياً
      unit_amount: Math.round(item.price * item.qty * 100 / item.qty), // سعر الوحدة
      product_data: {
        name: item.name,
      },
    },
    quantity: item.qty,
  }));
  
  // 5. إنشاء جلسة الدفع في Stripe
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: lineItems,
    mode: 'payment',
    // معلومات الطلب كـ Metadata لتمريرها إلى Webhook
    metadata: { orderId: orderId.toString(), userEmail: req.user.email }, 
    
    // عناوين العودة (يجب تحديدها في ملف .env)
    success_url: `${process.env.CLIENT_URL}/order/${orderId}/success`,
    cancel_url: `${process.env.CLIENT_URL}/order/${orderId}/cancel`,
  });

  // 6. إرسال رابط الجلسة للواجهة الأمامية
  res.json({
    success: true,
    message: 'تم إنشاء جلسة الدفع بنجاح.',
    sessionId: session.id, // ID الجلسة الذي تستخدمه الواجهة الأمامية لإعادة التوجيه
  });
});


// 2. معالجة Webhook من Stripe (لتحديث حالة الطلب بعد الدفع)
// المسار: POST /api/v1/payment/webhook (عام، لكن يجب التحقق من التوقيع)
const stripeWebhookHandler = asyncHandler(async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;
  
  // 1. التحقق من صحة التوقيع (إجراء أمان حاسم)
  try {
    event = stripe.webhooks.constructEvent(
      req.body, // يجب أن يكون body الطلب هو raw body (نص خام)
      sig,
      process.env.STRIPE_WEBHOOK_SECRET // المفتاح السري للويب هوك
    );
  } catch (err) {
    console.error(`❌ خطأ Webhook: ${err.message}`);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }
  
  // 2. معالجة الحدث
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    const orderId = session.metadata.orderId;
    
    const order = await Order.findById(orderId);
    
    if (order && !order.isPaid) {
      // تحديث حالة الطلب
      order.isPaid = true;
      order.paidAt = Date.now();
      
      // تفاصيل الدفع من Stripe
      order.paymentResult = {
        id: session.id,
        status: 'succeeded',
        update_time: new Date().toISOString(),
        email_address: session.customer_details ? session.customer_details.email : 'N/A',
      };
      
      await order.save();
      console.log(`✅ تم تحديث الطلب #${orderId} إلى مدفوع بواسطة Webhook.`);
    }
  }

  // الرد على Stripe برمز 200 لتأكيد الاستلام
  res.json({ received: true });
});

export { createStripeCheckoutSession, stripeWebhookHandler };
