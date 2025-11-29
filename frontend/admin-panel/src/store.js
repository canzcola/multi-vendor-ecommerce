// admin-panel/src/store.js

import { configureStore } from '@reduxjs/toolkit';
import { apiSlice } from './slices/apiSlice';
import authReducer from './slices/authSlice';
// استيراد الشرائح الجديدة
import { adminUsersApiSlice } from './slices/adminUsersApiSlice'; 
import { adminAnalyticsApiSlice } from './slices/adminAnalyticsApiSlice'; 


const store = configureStore({
  reducer: {
    // 1. RTK Query
    [apiSlice.reducerPath]: apiSlice.reducer,
    
    // 2. الشرائح العادية (Auth)
    auth: authReducer, 
    
    // 3. ربط شرائح المدير بالـ API Slice
    [adminUsersApiSlice.reducerPath]: adminUsersApiSlice.reducer,
    [adminAnalyticsApiSlice.reducerPath]: adminAnalyticsApiSlice.reducer,
  },
  
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
        apiSlice.middleware
    ),
  
  devTools: process.env.NODE_ENV !== 'production',
});

export default store;
