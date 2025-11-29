import { apiSlice } from './apiSlice';
import { ORDERS_URL, PAYPAL_URL } from '../constants'; // 🔑 يتم استيراد مسارات الطلبات و PayPal

export const ordersApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        // 1. Mutation: إنشاء طلب جديد (للمستخدم)
        createOrder: builder.mutation({
            query: (order) => ({
                url: ORDERS_URL, // POST /api/orders
                method: 'POST',
                body: order,
            }),
        }),

        // 2. Query: جلب تفاصيل طلب واحد (للمستخدم)
        getOrderDetails: builder.query({
            query: (orderId) => ({
                url: `${ORDERS_URL}/${orderId}`, // GET /api/orders/:id
            }),
            keepUnusedDataFor: 5,
        }),

        // 3. Mutation: دفع الطلب (للمستخدم)
        payOrder: builder.mutation({
            query: ({ orderId, details }) => ({
                url: `${ORDERS_URL}/${orderId}/pay`, // PUT /api/orders/:id/pay
                method: 'PUT',
                body: details,
            }),
        }),

        // 4. Query: جلب مفتاح عميل PayPal (لتفعيل زر الدفع)
        getPayPalClientId: builder.query({
            query: () => ({
                url: PAYPAL_URL, // GET /api/config/paypal
            }),
            keepUnusedDataFor: 5,
        }),

        // 5. Query: جلب طلبات المستخدم الحالي (للمستخدم)
        getMyOrders: builder.query({
            query: () => ({
                url: `${ORDERS_URL}/myorders`, // GET /api/orders/myorders
            }),
            keepUnusedDataFor: 5,
        }),
        
        // 6. 🔑 Query: جلب جميع الطلبات (للمسؤول)
        getOrders: builder.query({
            query: () => ({
                url: ORDERS_URL, // GET /api/orders
            }),
            // لا نستخدم providesTags لأننا لا نريد تخزينها مؤقتاً (نحتاج أحدث البيانات)
            keepUnusedDataFor: 5,
        }),

        // 7. 🔑 Mutation: تحديث حالة التوصيل (للمسؤول)
        deliverOrder: builder.mutation({
            query: (orderId) => ({
                url: `${ORDERS_URL}/${orderId}/deliver`, // PUT /api/orders/:id/deliver
                method: 'PUT',
            }),
        }),
    }),
});

// 🔑 تصدير جميع الـ Hooks
export const {
    useCreateOrderMutation,
    useGetOrderDetailsQuery,
    usePayOrderMutation,
    useGetPayPalClientIdQuery,
    useGetMyOrdersQuery,
    useGetOrdersQuery,          // 🔑 لـ OrderListScreen.jsx
    useDeliverOrderMutation,    // 🔑 لـ OrderDetailsScreen.jsx (المسؤول)
} = ordersApiSlice;
