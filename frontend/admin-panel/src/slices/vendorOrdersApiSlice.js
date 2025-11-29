// vendor-dashboard/src/slices/vendorOrdersApiSlice.js

import { VENDOR_ORDERS_URL } from '../constants';
import { apiSlice } from './apiSlice';

export const vendorOrdersApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // 1. جلب جميع طلبات البائع (Query)
    getVendorOrders: builder.query({
      query: () => ({
        url: VENDOR_ORDERS_URL,
      }),
      providesTags: ['Order'],
    }),
    
    // 2. تحديث حالة الطلب (مثال: شُحن، تم التوصيل) (Mutation)
    updateOrderStatus: builder.mutation({
      query: (data) => ({
        url: `${VENDOR_ORDERS_URL}/${data.orderId}/status`,
        method: 'PUT',
        body: { status: data.status },
      }),
      invalidatesTags: ['Order'],
    }),
  }),
});

export const { 
  useGetVendorOrdersQuery, 
  useUpdateOrderStatusMutation 
} = vendorOrdersApiSlice;
