// src/slices/locationSlice.js

import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    country: localStorage.getItem('userCountry') || 'مصر', // قيمة افتراضية أو من التخزين المحلي
    loading: false,
};

const locationSlice = createSlice({
    name: 'location',
    initialState,
    reducers: {
        // دالة لبدء عملية جلب الموقع (لتشغيل شريط تحميل إذا لزم الأمر)
        fetchLocationStart: (state) => {
            state.loading = true;
        },
        // دالة لتخزين البلد الذي تم تحديده
        setLocation: (state, action) => {
            state.country = action.payload;
            state.loading = false;
            // حفظ في التخزين المحلي لتبقى بعد تحديث الصفحة
            localStorage.setItem('userCountry', action.payload); 
        },
        // دالة في حالة فشل الجلب
        fetchLocationFailure: (state) => {
            state.loading = false;
        },
    },
});

export const { setLocation, fetchLocationStart, fetchLocationFailure } = locationSlice.actions;

export default locationSlice.reducer;
