import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
// يفترض وجود الثوابت التالية في ملف constants.js
import { BASE_URL, VENDORS_URL, UPLOADS_URL } from '../constants'; 

const baseQuery = fetchBaseQuery({ baseUrl: BASE_URL });

export const apiSlice = createApi({
  baseQuery,
  // أنواع التاجز المستخدمة لـ Invalidation والـ Caching
  tagTypes: ['VendorProduct', 'VendorOrder', 'User'], 
  endpoints: (builder) => ({
    
    // 1. المصادقة (Authentication) 🔒
    vendorLogin: builder.mutation({
      query: (data) => ({
        url: '/api/users/auth', // افتراض استخدام مسار المستخدمين العام
        method: 'POST',
        body: data,
      }),
    }),
    
    // 2. الإحصائيات (Dashboard Stats) 📈
    getVendorStats: builder.query({
      query: () => ({
        url: `${VENDORS_URL}/dashboard`, // /api/vendors/dashboard
      }),
      providesTags: ['VendorOrder', 'VendorProduct'], // تعتمد على تحديث المنتجات والطلبات
    }),

    // 3. إدارة المنتجات (Product Management) 📦
    
    // جلب منتجات البائع الحالي
    getVendorProducts: builder.query({
      query: () => ({
        url: `${VENDORS_URL}/products`,
      }),
      providesTags: ['VendorProduct'],
    }),

    // جلب تفاصيل منتج واحد (للتعديل)
    getVendorProductDetails: builder.query({
      query: (productId) => ({
        url: `${VENDORS_URL}/products/${productId}`,
      }),
      providesTags: (result, error, productId) => [{ type: 'VendorProduct', id: productId }],
    }),

    // إنشاء منتج جديد (يتم إرسال الحد الأدنى من البيانات للباك إند لإنشاء Placeholder)
    createVendorProduct: builder.mutation({
      query: () => ({
        url: `${VENDORS_URL}/products`,
        method: 'POST',
      }),
      invalidatesTags: ['VendorProduct'],
    }),

    // تحديث منتج موجود
    updateVendorProduct: builder.mutation({
      query: (data) => ({
        url: `${VENDORS_URL}/products/${data.productId}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, data) => [{ type: 'VendorProduct', id: data.productId }, 'VendorProduct'],
    }),
    
    // حذف منتج
    deleteVendorProduct: builder.mutation({
      query: (productId) => ({
        url: `${VENDORS_URL}/products/${productId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['VendorProduct'],
    }),

    // 4. إدارة الطلبات (Order Management) 📝
    
    // جلب طلبات البائع (التي تحتوي على منتجاته)
    getVendorOrders: builder.query({
      query: () => ({
        url: `${VENDORS_URL}/orders`, // /api/vendors/orders
      }),
      providesTags: ['VendorOrder'],
    }),

    // تحديث حالة توصيل عنصر طلب معين (مثال)
    updateOrderItemDeliveryStatus: builder.mutation({
        query: ({ orderId, itemId, status }) => ({
            url: `${VENDORS_URL}/orders/${orderId}/items/${itemId}`,
            method: 'PUT',
            body: { status },
        }),
        invalidatesTags: ['VendorOrder'],
    }),

    // 5. رفع الملفات (Image Uploads) 🖼️
    
    // رفع صور المنتجات (يفترض أن هذا المسار هو مسار رفع عام)
    uploadProductImage: builder.mutation({
      query: (data) => ({
        url: `${UPLOADS_URL}`, // /api/uploads
        method: 'POST',
        body: data,
      }),
    }),
  }),
});

// تصدير الـ Hooks لاستخدامها في الشاشات
export const { 
    useVendorLoginMutation, 
    useGetVendorStatsQuery, 
    useGetVendorProductsQuery, 
    useGetVendorProductDetailsQuery,
    useCreateVendorProductMutation,
    useUpdateVendorProductMutation,
    useDeleteVendorProductMutation,
    useGetVendorOrdersQuery,
    useUpdateOrderItemDeliveryStatusMutation,
    useUploadProductImageMutation
} = apiSlice;
