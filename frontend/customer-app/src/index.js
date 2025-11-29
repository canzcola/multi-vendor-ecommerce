// src/index.js

import React from 'react';
import ReactDOM from 'react-dom/client';
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './store';
import ProductListScreen from './screens/ProductListScreen';

// 🔑 تصحيح مسارات ملفات CSS: تأكد من وجود هذه الملفات
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';

import App from './App';
// 🔑 تم التعليق على الاستيراد إذا لم يكن موجودًا لمنع الخطأ
// import reportWebVitals from './reportWebVitals'; 

// ... بقية الاستيرادات والمسارات
import HomeScreen from './screens/HomeScreen';
import ProductScreen from './screens/ProductScreen';
import CartScreen from './screens/CartScreen';
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import ProfileScreen from './screens/ProfileScreen';

// 🚨 المسارات الخاصة بالمدير (Admin Routes) التي أشار إليها الخطأ

import ProductEditScreen from './screens/admin/ProductEditScreen';
// استيراد شاشات المدير (Admin Screens)
import UserListScreen from './screens/admin/UserListScreen'; // 🔑 تم إضافته حديثاً
import UserEditScreen from './screens/admin/UserEditScreen'; // 🔑 تم إضافته حديثاً
import OrderListScreen from './screens/admin/OrderListScreen'; // 🔑 تم إضافته حديثاً
//


const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<App />}>
      
      {/* 🧭 المسارات العامة (Public Routes) */}
      <Route index={true} path='/' element={<HomeScreen />} />
      <Route path='/product/:id' element={<ProductScreen />} />
      <Route path='/cart' element={<CartScreen />} />
      <Route path='/login' element={<LoginScreen />} />
      <Route path='/register' element={<RegisterScreen />} />
      <Route path='/search' element={<ProductListScreen />} />

      {/* 🔒 المسارات الخاصة (Private Routes) - ستأتي هنا */}
      <Route path='' element={null}>
        <Route path='/profile' element={<ProfileScreen />} />
      </Route>

      {/* 🛡️ مسارات المدير (Admin Routes) - تمت الإضافة لحل مشاكل imports */}
      <Route path='' element={null}> 
        <Route path='/admin/productlist' element={<ProductListScreen />} />
        <Route path='/admin/product/:id/edit' element={<ProductEditScreen />} />
        <Route path='/admin/userlist' element={<UserListScreen />} /> 
        <Route path='/admin/user/:id/edit' element={<UserEditScreen />} />
        <Route path='/admin/orderlist' element={<OrderListScreen />} />
      </Route>

    </Route>
  )
);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </React.StrictMode>
);

// 🔑 تم التعليق على استدعاء الدالة
// reportWebVitals();
