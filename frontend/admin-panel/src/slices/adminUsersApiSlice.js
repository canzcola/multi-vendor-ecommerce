// admin-panel/src/slices/adminUsersApiSlice.js

import { ADMIN_USERS_URL } from '../constants';
import { apiSlice } from './apiSlice';

export const adminUsersApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // 1. جلب جميع المستخدمين (Query)
    getUsers: builder.query({
      query: () => ({
        url: ADMIN_USERS_URL,
      }),
      providesTags: ['User'],
    }),
    
    // 2. تحديث بيانات مستخدم أو تغيير دوره (Mutation)
    updateUser: builder.mutation({
      query: (data) => ({
        url: `${ADMIN_USERS_URL}/${data.userId}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['User'], 
    }),

    // 3. حذف مستخدم (Mutation)
    deleteUser: builder.mutation({
      query: (userId) => ({
        url: `${ADMIN_USERS_URL}/${userId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['User'],
    }),
  }),
});

export const { 
  useGetUsersQuery, 
  useUpdateUserMutation, 
  useDeleteUserMutation 
} = adminUsersApiSlice;
