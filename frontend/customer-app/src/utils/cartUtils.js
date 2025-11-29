// src/utils/cartUtils.js

// دالة لحساب عدد عشريين فقط
const addDecimals = (num) => {
    return (Math.round(num * 100) / 100).toFixed(2);
};

export const updateCart = (state) => {
    // 1. حساب سعر العناصر (itemsPrice)
    const itemsPrice = state.cartItems.reduce(
        (acc, item) => acc + item.price * item.qty,
        0
    );

    state.itemsPrice = addDecimals(itemsPrice);

    // 2. حساب سعر الشحن: إذا كان سعر العناصر أكثر من 100، يكون الشحن مجاني (0)، وإلا 10
    const shippingPrice = itemsPrice > 100 ? 0 : 10;
    state.shippingPrice = addDecimals(shippingPrice);

    // 3. حساب الضريبة (taxPrice): 15% من سعر العناصر
    const taxPrice = 0.15 * itemsPrice;
    state.taxPrice = addDecimals(taxPrice);

    // 4. حساب السعر الإجمالي (totalPrice)
    const totalPrice = itemsPrice + shippingPrice + taxPrice;
    state.totalPrice = addDecimals(totalPrice);

    // 5. حفظ الحالة المحدثة في الذاكرة المحلية
    localStorage.setItem('cart', JSON.stringify(state));

    return state;
};
