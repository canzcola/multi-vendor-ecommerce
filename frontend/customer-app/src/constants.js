// عنوان الخادم الخلفي (Backend)
// 🔑 إذا كنت تعمل محليًا، استخدم هذا العنوان. يجب تغييره عند النشر (Deployment).
export const BASE_URL = ''; // نتركه فارغًا عند استخدام Proxy في package.json أو عند النشر على نفس الدومين

// ----------------------------------------------------
// مسارات API Endpoints
// ----------------------------------------------------

// 1. مسار المنتجات
export const PRODUCTS_URL = '/api/products';

// 2. مسار المستخدمين والمصادقة (Auth)
export const USERS_URL = '/api/users';

// 3. مسار الطلبات
export const ORDERS_URL = '/api/orders';

// 4. مسار التحميل (لرفع الصور)
export const UPLOADS_URL = '/api/upload';

// 5. مسار PayPal (لعملية الدفع)
export const PAYPAL_URL = '/api/config/paypal';
