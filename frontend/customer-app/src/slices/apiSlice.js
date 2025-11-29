// admin-panel/src/slices/apiSlice.js

import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
// eslint-disable-next-line no-unused-vars
import { BASE_URL, USERS_URL, PRODUCTS_URL } from '../constants';

const baseQuery = fetchBaseQuery({ baseUrl: BASE_URL });

export const apiSlice = createApi({
  baseQuery,
  // إضافة علامات (Tags) جديدة خاصة بمهام المدير
  tagTypes: ['User', 'Product', 'Order', 'Analytics'], 
  endpoints: (builder) => ({
  login: builder.mutation({
      query: (data) => ({
        url: `${USERS_URL}/auth`, // يفترض أن هذا هو مسار المصادقة في الخلفية
        method: 'POST',
        body: data,
      }),
      
      }),

  }),
  
});
export const productsApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.query({
      query: () => ({
        url: PRODUCTS_URL, // 💡 تم استخدام المتغير الآن
      }),
    }),
  }),
});



export const { useLoginMutation } = apiSlice;
