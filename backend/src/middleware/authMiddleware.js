// backend/src/middleware/authMiddleware.js

import jwt from 'jsonwebtoken';
import asyncHandler from 'express-async-handler';
import User from '../models/userModel.js'; 

// 1. Middleware لحماية المسارات (Protect)
// التحقق من صلاحية التوكن (JWT) المخزن في الكوكي
const protect = asyncHandler(async (req, res, next) => {
    let token;

    // قراءة JWT من الكوكي 'jwt'
    token = req.cookies.jwt; 

    if (token) {
        try {
            // التحقق من التوكن واستخراج الـ userId
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            
            // ربط كائن المستخدم بالطلب (بدون كلمة المرور)
            req.user = await User.findById(decoded.userId).select('-password');
            
            next();
        } catch (error) {
            console.error(error);
            res.status(401);
            throw new Error('التفويض غير صالح، فشل التوكن');
        }
    } else {
        res.status(401);
        throw new Error('التفويض غير صالح، لا يوجد توكن');
    }
});

// 2. Middleware لصلاحيات المدير (authorizeAdmin)
// التحقق مما إذا كان المستخدم مسجلاً كمدير (isAdmin: true)
const authorizeAdmin = (req, res, next) => {
    // يجب أن يكون المستخدم موجوداً (تم تمريره من 'protect') وأن يكون لديه isAdmin: true
    if (req.user && req.user.isAdmin) {
        next();
    } else {
        res.status(403); // Forbidden
        throw new Error('ليس لديك صلاحية الوصول كمدير');
    }
};

// 🔑 تصدير كلتا الدالتين بالتصدير المسمى (Named Exports)
export { protect, authorizeAdmin };
