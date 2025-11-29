// src/slices/userSlice.js

import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  // جلب معلومات المستخدم من الذاكرة المحلية عند تحميل التطبيق
  userInfo: localStorage.getItem('userInfo') 
    ? JSON.parse(localStorage.getItem('userInfo')) 
    : null,
};

const userSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // عند تسجيل الدخول: حفظ بيانات المستخدم في Redux والذاكرة المحلية
    setCredentials: (state, action) => {
      state.userInfo = action.payload;
      localStorage.setItem('userInfo', JSON.stringify(action.payload));
    },
    // عند تسجيل الخروج: حذف بيانات المستخدم من Redux والذاكرة المحلية
    logout: (state, action) => {
      state.userInfo = null;
      localStorage.removeItem('userInfo');
    },
  },
});

export const { setCredentials, logout } = userSlice.actions;

export default userSlice.reducer;
