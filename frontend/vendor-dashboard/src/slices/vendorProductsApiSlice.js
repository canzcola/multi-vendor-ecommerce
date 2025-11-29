// vendor-dashboard/src/slices/vendorProductsApiSlice.js

import { VENDOR_PRODUCTS_URL } from '../constants';
import { apiSlice } from './apiSlice';

export const vendorProductsApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // 1. جلب جميع منتجات البائع (Query)
    getVendorProducts: builder.query({
      query: () => ({
        url: VENDOR_PRODUCTS_URL,
      }),
      providesTags: ['Product'],
      keepUnusedDataFor: 5,
    }),
    
    // 2. إنشاء منتج جديد (Mutation)
    createProduct: builder.mutation({
      query: (data) => ({
        url: VENDOR_PRODUCTS_URL,
        method: 'POST',
        body: data,
      }),
      // إجبار RTK Query على إعادة جلب المنتجات بعد الإنشاء
      invalidatesTags: ['Product'], 
    }),

    // 3. تحديث منتج موجود (Mutation)
    updateProduct: builder.mutation({
      query: (data) => ({
        url: `${VENDOR_PRODUCTS_URL}/${data.productId}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['Product'], 
    }),

    // 4. حذف منتج (Mutation)
    deleteProduct: builder.mutation({
      query: (productId) => ({
        url: `${VENDOR_PRODUCTS_URL}/${productId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Product'],
    }),
  }),
});

export const { 
  useGetVendorProductsQuery, 
  useCreateProductMutation, 
  useUpdateProductMutation,
  useDeleteProductMutation 
} = vendorProductsApiSlice;
