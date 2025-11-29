// backend/utils/generateToken.js
import jwt from 'jsonwebtoken';

const generateToken = (res, userId) => {
  // 1. إنشاء رمز JWT
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: '30d', // مدة صلاحية الرمز (مثلاً 30 يوم)
  });

  // 2. تعيين الرمز ككوكي (Cookie)
  res.cookie('jwt', token, {
    httpOnly: true, // لا يمكن الوصول إليه عبر JavaScript
    secure: process.env.NODE_ENV !== 'development', // استخدم HTTPS في الإنتاج
    sameSite: 'strict', // حماية من هجمات CSRF
    maxAge: 30 * 24 * 60 * 60 * 1000, // 30 يوماً بالمللي ثانية
  });
};

export default generateToken;
