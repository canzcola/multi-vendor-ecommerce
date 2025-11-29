// backend/middleware/errorMiddleware.js (مثال)

// 1. معالج 404 (يكتشف المسار غير الموجود)
const notFound = (req, res, next) => {
    // إنشاء خطأ 404
    const error = new Error(`Not Found - ${req.originalUrl}`);
    res.status(404);
    next(error); // تمرير الخطأ إلى errorHandler
};

// 2. معالج الأخطاء العام (يُرجع JSON دائماً)
const errorHandler = (err, req, res, next) => {
    // إذا كان رمز الحالة 200، اجعله 500 (خطأ عام)
    let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    let message = err.message;

    // إذا كان هناك خطأ في MongoDB (خطأ ID غير صالح)
    if (err.name === 'CastError' && err.kind === 'ObjectId') {
        message = `Resource not found`;
        statusCode = 404;
    }

    res.status(statusCode).json({
        message: message,
        stack: process.env.NODE_ENV === 'production' ? '🥞' : err.stack,
    });
};

export { notFound, errorHandler };
