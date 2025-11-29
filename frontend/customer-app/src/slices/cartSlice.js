// src/slices/cartSlice.js

import { createSlice } from '@reduxjs/toolkit';
import { updateCart } from '../utils/cartUtils'; // 🔑 يجب إنشاء هذا الملف لاحقًا

// جلب حالة السلة من الذاكرة المحلية أو البدء بحالة فارغة
const initialState = localStorage.getItem('cart') 
    ? JSON.parse(localStorage.getItem('cart')) 
    : { cartItems: [], shippingAddress: {}, paymentMethod: 'PayPal' };


const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        // 1. إضافة أو تحديث عنصر في السلة
        addToCart: (state, action) => {
            const item = action.payload;

            // التحقق مما إذا كان العنصر موجودًا بالفعل
            const existItem = state.cartItems.find((x) => x._id === item._id);

            if (existItem) {
                // إذا كان موجودًا، استبدله بالعنصر الجديد
                state.cartItems = state.cartItems.map((x) =>
                    x._id === existItem._id ? item : x
                );
            } else {
                // إذا لم يكن موجودًا، أضفه إلى القائمة
                state.cartItems.push(item);
            }

            // تحديث الأسعار وحفظها في الذاكرة المحلية
            return updateCart(state);
        },

        // 2. إزالة عنصر من السلة (يحل مشكلة الخطأ)
        removeFromCart: (state, action) => {
            const idToRemove = action.payload;
            
            // تصفية العناصر وإزالة العنصر الذي يطابق الـ ID
            state.cartItems = state.cartItems.filter((x) => x._id !== idToRemove);
            
            // تحديث الأسعار وحفظها
            return updateCart(state);
        },
        
        // 3. حفظ عنوان الشحن
        saveShippingAddress: (state, action) => {
            state.shippingAddress = action.payload;
            return updateCart(state);
        },
        
        // 4. حفظ طريقة الدفع
        savePaymentMethod: (state, action) => {
            state.paymentMethod = action.payload;
            return updateCart(state);
        },

        // 5. مسح عناصر السلة بالكامل (بعد تقديم الطلب)
        clearCartItems: (state, action) => {
            state.cartItems = [];
            return updateCart(state);
        },
        
        // 6. مسح السلة بالكامل (بما في ذلك العنوان وطريقة الدفع) عند تسجيل الخروج
        logout: (state) => {
            state.cartItems = [];
            state.shippingAddress = {};
            state.paymentMethod = 'PayPal';
            return updateCart(state);
        },
        
    },
});

// تصدير الـ Action Creators لاستخدامها في المكونات
export const { 
    addToCart, 
    removeFromCart, 
    saveShippingAddress, 
    savePaymentMethod,
    clearCartItems,
    logout
} = cartSlice.actions;

// تصدير الـ Reducer لاستخدامه في store.js
export default cartSlice.reducer;
