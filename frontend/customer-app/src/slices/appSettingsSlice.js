// frontend/src/slices/appSettingsSlice.js

import { createSlice } from '@reduxjs/toolkit';

// 🔑 البيانات الافتراضية
const initialState = {
    language: localStorage.getItem('appLang') || 'ar', // الافتراضي: العربية
    country: localStorage.getItem('appCountry') || 'EG', // الافتراضي: مصر
};

const appSettingsSlice = createSlice({
    name: 'appSettings',
    initialState,
    reducers: {
        // دالة لتغيير اللغة
        setLanguage: (state, action) => {
            state.language = action.payload;
            localStorage.setItem('appLang', action.payload);
        },
        // دالة لتغيير الدولة
        setCountry: (state, action) => {
            state.country = action.payload;
            localStorage.setItem('appCountry', action.payload);
        },
    },
});

export const { setLanguage, setCountry } = appSettingsSlice.actions;
export default appSettingsSlice.reducer;

// 💡 تذكر إضافة هذا الـ Slice إلى متجر Redux (store.js)
