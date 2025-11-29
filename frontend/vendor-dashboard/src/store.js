// vendor-dashboard/src/store.js
import { configureStore } from '@reduxjs/toolkit';
import { apiSlice } from './slices/vendorApiSlice';
import authReducer from './slices/vendorAuthSlice';

const store = configureStore({
  reducer: {
    [apiSlice.reducerPath]: apiSlice.reducer,
    auth: authReducer,
    // هنا يمكن إضافة شرائح أخرى مثل الإحصائيات أو الإشعارات
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlice.middleware),
  devTools: true,
});

export default store;
