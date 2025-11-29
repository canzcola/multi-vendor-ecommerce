// backend/src/utils/paypal.js

import fetch from 'node-fetch'; // تحتاج إلى تثبيت node-fetch إذا لم يكن مثبتاً (npm install node-fetch)

// @desc    التحقق من صحة الدفع عبر PayPal
// @param   {string} orderId - مُعرِّف المعاملة من PayPal
// @returns {Object} - يحتوي على verified (صحيح/خطأ) و value (قيمة الدفع)
export async function verifyPayPalPayment(orderId) {
    const paypalClientId = process.env.PAYPAL_CLIENT_ID;
    const paypalAppSecret = process.env.PAYPAL_SECRET;

    // 1. جلب رمز الوصول (Access Token)
    const base64Token = Buffer.from(
        `${paypalClientId}:${paypalAppSecret}`,
        'utf-8'
    ).toString('base64');

    const PAYPAL_API_URL = process.env.NODE_ENV === 'production' 
        ? 'https://api-m.paypal.com' 
        : 'https://api-m.sandbox.paypal.com';

    const response = await fetch(`${PAYPAL_API_URL}/v1/oauth2/token`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            Authorization: `Basic ${base64Token}`,
        },
        body: 'grant_type=client_credentials',
    });

    const data = await response.json();
    const accessToken = data.access_token;

    // 2. التحقق من تفاصيل الطلب (Order Details)
    const verifiedResponse = await fetch(`${PAYPAL_API_URL}/v2/checkout/orders/${orderId}`, {
        method: 'GET',
        headers: {
            Authorization: `Bearer ${accessToken}`,
        },
    });

    const verifiedData = await verifiedResponse.json();

    // 3. إرجاع نتيجة التحقق
    return {
        verified: verifiedData.status === 'COMPLETED',
        value: verifiedData.purchase_units[0].amount.value,
    };
}

// @desc    التحقق مما إذا كانت المعاملة جديدة
// @param   {Object} OrderModel - نموذج الطلب (Mongoose Model)
// @param   {string} paypalTransactionId - مُعرِّف المعاملة من PayPal
// @returns {boolean}
export async function checkIfNewTransaction(OrderModel, paypalTransactionId) {
    return (
        await OrderModel.find({
            'paymentResult.id': paypalTransactionId,
        }).countDocuments()
    ) === 0;
}
