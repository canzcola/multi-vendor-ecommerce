// src/components/PrivateRoute.jsx
import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const PrivateRoute = () => {
    const { userInfo } = useSelector((state) => state.auth);
    
    // إذا كان المستخدم مسجل دخوله، يتم عرض المحتوى (<Outlet/>)، وإلا يتم التوجيه إلى صفحة تسجيل الدخول.
    return userInfo ? <Outlet /> : <Navigate to='/login' replace />;
};

export default PrivateRoute;
