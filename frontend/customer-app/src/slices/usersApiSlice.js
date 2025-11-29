// frontend/src/slices/usersApiSlice.js

import { apiSlice } from './apiSlice';
const USERS_URL = '/api/users';

export const usersApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        
        // 1. المصادقة وتسجيل الخروج والبروفايل
        login: builder.mutation({
            query: (data) => ({
                url: `${USERS_URL}/auth`,
                method: 'POST',
                body: data,
            }),
        }),
        register: builder.mutation({
            query: (data) => ({
                url: USERS_URL,
                method: 'POST',
                body: data,
            }),
        }),
        logout: builder.mutation({
            query: () => ({
                url: `${USERS_URL}/logout`,
                method: 'POST',
            }),
        }),
        profile: builder.mutation({
            query: (data) => ({
                url: `${USERS_URL}/profile`,
                method: 'PUT',
                body: data,
            }),
        }),

        // 2. دوال سجل التصفح (History) 🔑🔑🔑
        getHistory: builder.query({
            query: () => ({
                url: `${USERS_URL}/history`,
                method: 'GET',
            }),
            providesTags: ['History'], 
        }),
        addToHistory: builder.mutation({
            query: (data) => ({
                url: `${USERS_URL}/history/add`,
                method: 'POST',
                body: data, // { productId: '...' }
            }),
            invalidatesTags: ['History'],
        }),
        
        // 3. دوال المدير (Admin) والتجار
        getUsers: builder.query({
            query: () => ({
                url: USERS_URL,
            }),
            providesTags: ['User'], 
            keepUnusedDataFor: 5,
        }),
        deleteUser: builder.mutation({
            query: (userId) => ({
                url: `${USERS_URL}/${userId}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['User'],
        }),
        updateUser: builder.mutation({
            query: (data) => ({
                url: `${USERS_URL}/${data.userId}`,
                method: 'PUT',
                body: data,
            }),
            invalidatesTags: ['User'],
        }),
        getUserDetails: builder.query({
            query: (id) => ({
                url: `${USERS_URL}/${id}`,
            }),
            keepUnusedDataFor: 5,
        }),
        getTopVendors: builder.query({
            query: () => ({
                url: `${USERS_URL}/topvendors`,
                method: 'GET',
            }),
            keepUnusedDataFor: 5,
        }),
    }),
});


export const {
    useLoginMutation,
    useLogoutMutation,
    useRegisterMutation,
    useProfileMutation,
    useGetUsersQuery,
    useDeleteUserMutation,
    useUpdateUserMutation,
    useGetUserDetailsQuery,
    useGetTopVendorsQuery,
    useGetHistoryQuery, // 🔑 تصدير الهوك الجديد
    useAddToHistoryMutation, // 🔑 تصدير الهوك الجديد
} = usersApiSlice;
