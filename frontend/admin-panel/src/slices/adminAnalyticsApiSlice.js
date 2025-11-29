// admin-panel/src/slices/adminAnalyticsApiSlice.js

import { ADMIN_ANALYTICS_URL } from '../constants';
import { apiSlice } from './apiSlice';

export const adminAnalyticsApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // 1. جلب بيانات المبيعات للرسم البياني (Query)
    getSalesData: builder.query({
      query: () => ({
        url: `${ADMIN_ANALYTICS_URL}/sales`,
      }),
      providesTags: ['Analytics'],
    }),
    
    // 2. جلب إحصائيات لوحة التحكم الأساسية (Query)
    getDashboardStats: builder.query({
      query: () => ({
        url: `${ADMIN_ANALYTICS_URL}/stats`,
      }),
      providesTags: ['Analytics'],
    }),
  }),
});

export const { 
  useGetSalesDataQuery, 
  useGetDashboardStatsQuery 
} = adminAnalyticsApiSlice;
