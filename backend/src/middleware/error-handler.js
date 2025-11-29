/**
 * @fileoverview مُعالِج الأخطاء المخصص لـ Express
 */

// معالجة الأخطاء 404
const notFound = (req, res, next) => {
  const error = new Error(`غير موجود - ${req.originalUrl}`);
  res.status(404);
  next(error);
};

// المعالج العام للأخطاء
const errorHandler = (err, req, res, next) => {
  // تحديد رمز الحالة (Status Code)
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode);

  // إرسال استجابة الخطأ بالهيكل الموحد
  res.json({
    success: false,
    message: err.message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack, // إظهار الـ stack في وضع التطوير فقط
    data: null,
    error: {
      code: statusCode,
      details: err.stack
    }
  });
};

export { notFound, errorHandler };
