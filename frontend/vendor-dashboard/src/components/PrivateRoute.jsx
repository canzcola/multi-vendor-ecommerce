// src/components/PrivateRoute.jsx

import { Outlet, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const PrivateRoute = ({ requiredRole }) => {
  // قراءة بيانات المستخدم من شريحة المصادقة (Auth Slice)
  const { userInfo } = useSelector((state) => state.auth); 

  // التحقق من تسجيل الدخول
  if (!userInfo) {
    // إذا لم يكن مسجلاً، وجهه إلى صفحة تسجيل الدخول
    return <Navigate to="/login" replace />;
  }

  // التحقق من الدور (Role Check - مهم جداً للـ Vendor/Admin)
  if (requiredRole && userInfo.role !== requiredRole) {
    // إذا كان مسجلاً ولكن ليس لديه الدور المطلوب، وجهه إلى الصفحة الرئيسية
    // هذا يحمي مسارات المدير والبائع
    return <Navigate to="/" replace />; 
  }

  // إذا كان مسجلاً ولديه الدور الصحيح، اسمح له بالوصول للمسار المطلوب
  return <Outlet />;
};

export default PrivateRoute;
