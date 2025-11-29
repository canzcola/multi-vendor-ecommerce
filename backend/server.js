// backend/server.js

import express from 'express';
import cors from 'cors'; // 🔑 تم استيرادها
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import path from 'path'; // 🔑 تم الاستيراد لحل ReferenceError: path is not defined
import { fileURLToPath } from 'url'; // 🔑 لدعم ES Modules

import connectDB from './src/config/db.js';
import { notFound, errorHandler } from './src/middleware/errorMiddleware.js';

// 🔑 استيراد ملفات الـ Routes (المسارات)
import productRoutes from './src/routes/productRoutes.js';
import userRoutes from './src/routes/userRoutes.js';
import orderRoutes from './src/routes/orderRoutes.js'; 

dotenv.config();

// 🔑 تهيئة المتغيرات __dirname و __filename لبيئة ES Module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// الاتصال بقاعدة البيانات
connectDB();

const app = express();

app.use(cors({
    origin: 'http://localhost:3000', 
    credentials: true, 
}));

// 1. Middleware للجسم (Body Parser)
app.use(express.json()); // للسماح بتحليل JSON في الجسم (req.body)
app.use(express.urlencoded({ extended: true })); // للسماح بتحليل بيانات النموذج (form data)

// 2. Middleware للكوكي
app.use(cookieParser());

// 3. ربط المسارات (Routers)
app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes);
app.use('/api/orders', orderRoutes);

// 4. إعداد مسار الصور الثابتة (Static Images)
// 🔑 يفترض أن مجلد 'data' موجود في نفس مستوى 'server.js' (أي داخل مجلد 'backend')
const imagePath = path.join(__dirname, 'data', 'images');
app.use('/images', express.static(imagePath));


// 5. إعداد البيئة (الإنتاج أو التطوير)
if (process.env.NODE_ENV === 'production') {
  // 🔑 هذا الجزء يضاف لاحقاً عند نشر التطبيق (Deployment)
  // يضمن أن Express يخدم ملفات الـ frontend/build
  const frontendPath = path.join(__dirname, '..', 'frontend', 'build');
  app.use(express.static(frontendPath));

  // أي مسار لا يتم تعريفه أعلاه سيتم تحويله إلى index.html في الـ frontend
  app.get('*', (req, res) =>
    res.sendFile(path.resolve(frontendPath, 'index.html'))
  );
} else {
  // 🔑 في وضع التطوير (Development)
  app.get('/', (req, res) => {
    res.send('API is running...');
  });
}

// 6. Middleware معالجة الأخطاء
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
