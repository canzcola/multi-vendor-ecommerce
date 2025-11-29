// backend/src/middleware/error-middleware.js

// 1. معالج خطأ 404 (غير موجود)
const notFound = (req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  res.status(404);
  next(error); // يمرر الخطأ إلى المعالج التالي
};

// 2. معالج الأخطاء العام (يستخدم كوسيطة نهائية في server.js)
const errorHandler = (err, req, res, next) => {
  // أحياناً يكون الكود 200 لكنه خطأ خادم (نغيره إلى 500)
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode; 
  res.status(statusCode);

  res.json({
    message: err.message,
    // إظهار Stack Trace فقط في وضع التطوير (لأسباب أمنية)
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
};

export { notFound, errorHandler };
