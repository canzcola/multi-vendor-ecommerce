// backend/src/utils/calcPrices.js
// Helper function to add two decimal numbers accurately
function addDecimals(num) {
  return (Math.round(num * 100) / 100).toFixed(2);
}

// Function to calculate prices (items, tax, shipping, and total)
export const calcPrices = (orderItems) => {
  // Calculate the items price
  const itemsPrice = orderItems.reduce(
    (acc, item) => acc + (item.price * 100 * item.qty) / 100,
    0
  );

  // Calculate the shipping price (If order is over $100, free, else $10)
  const shippingPrice = itemsPrice > 100 ? 0 : 10;

  // Calculate the tax price (15% tax)
  const taxPrice = 0.15 * itemsPrice;

  // Calculate the total price
  const totalPrice = itemsPrice + shippingPrice + taxPrice;

  return {
    itemsPrice: addDecimals(itemsPrice),
    shippingPrice: addDecimals(shippingPrice),
    taxPrice: addDecimals(taxPrice),
    totalPrice: addDecimals(totalPrice),
  };
};

// ⬅️ تم التصدير باسم (Named Export) ليتوافق مع استيراد Controller
