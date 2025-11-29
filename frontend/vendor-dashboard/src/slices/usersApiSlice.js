// frontend/src/slices/usersApiSlice.js
import { apiSlice } from './apiSlice'; // ملف baseApi
const USERS_URL = '/api/v1/users'; // نقطة الدخول التي عرفناها في الخادم

export const usersApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (data) => ({
        url: `${USERS_URL}/login`, // المسار الكامل سيكون /api/v1/users/login
        method: 'POST',
        body: data,
      }),
    }),
    // ... تسجيل، إلخ
  }),
});

export const { useLoginMutation } = usersApiSlice; 
// هذه الـ Hook هي التي نستخدمها في LoginScreen.js
