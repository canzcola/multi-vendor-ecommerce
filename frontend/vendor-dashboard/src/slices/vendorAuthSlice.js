// vendor-dashboard/src/slices/vendorAuthSlice.js
import { createSlice } from '@reduxjs/toolkit';

// جلب بيانات البائع من التخزين المحلي عند التحميل
const initialState = {
  vendorInfo: localStorage.getItem('vendorInfo')
    ? JSON.parse(localStorage.getItem('vendorInfo'))
    : null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setVendorCredentials: (state, action) => {
      state.vendorInfo = action.payload;
      // حفظ البيانات محلياً
      localStorage.setItem('vendorInfo', JSON.stringify(action.payload));
    },
    vendorLogout: (state) => {
      state.vendorInfo = null;
      // مسح البيانات المحلية
      localStorage.removeItem('vendorInfo');
    },
  },
});

export const { setVendorCredentials, vendorLogout } = authSlice.actions;

export default authSlice.reducer;
