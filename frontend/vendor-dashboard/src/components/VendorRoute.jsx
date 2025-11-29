// vendor-dashboard/src/components/VendorRoute.jsx
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';

const VendorRoute = () => {
  // يفترض تخزين بيانات البائع في vendorInfo
  const { vendorInfo } = useSelector((state) => state.auth); 
  
  // تحقق من وجود بيانات البائع وأن دوره هو 'vendor' ومعتمد (اختياري)
  if (vendorInfo && vendorInfo.role === 'vendor' && vendorInfo.isVendorApproved) {
    return <Outlet />;
  } else {
    // إعادة توجيه إلى صفحة تسجيل الدخول إذا لم يكن بائعاً معتمداً
    return <Navigate to='/login' replace />;
  }
};

export default VendorRoute;
