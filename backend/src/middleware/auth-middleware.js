// backend/src/middleware/auth-middleware.js

import jwt from 'jsonwebtoken';
import asyncHandler from 'express-async-handler';
import User from '../models/userModel.js';

export const protect = asyncHandler(async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      // ⬅️ إذا كان المستخدم موجودًا، استمر، وإلا فسينتقل إلى next()
      const user = await User.findById(decoded.id).select('-password');
      
      if (!user) {
         res.status(401);
         throw new Error('المستخدم غير موجود أو غير مصرح به');
      }
      
      req.user = user;
      next(); 
    } catch (error) {
      console.error("JWT Error:", error.message);
      res.status(401);
      throw new Error('غير مصرح به، رمز مميز فاشل (Failed Token)');
    }
  }

  if (!token) {
    res.status(401);
    throw new Error('غير مصرح به، لا يوجد رمز مميز (Token)');
  }
});

export const restrictTo = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      res.status(403); 
      throw new Error('لا تملك صلاحية الوصول إلى هذا المسار');
    }
    next();
  };
};
