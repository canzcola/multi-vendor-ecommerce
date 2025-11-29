import React from 'react';
import { Routes, Route } from 'react-router-dom'; 
import { Container } from 'react-bootstrap'; 

// ... استيراد جميع الشاشات والمكونات ...
import Header from './components/Header';
import Footer from './components/Footer';
import HomeScreen from './screens/HomeScreen';
// ... شاشات أخرى ...
import PrivateRoute from './components/PrivateRoute';
import AdminRoute from './components/AdminRoute';
import ProductListScreen from './screens/admin/ProductListScreen';
import ProductEditScreen from './screens/admin/ProductEditScreen';

// 🔑 استيراد شاشات المستخدمين الجديدة للمسؤول
import UserListScreen from './screens/admin/UserListScreen'; 
import UserEditScreen from './screens/admin/UserEditScreen'; 
import OrderListScreen from './screens/admin/OrderListScreen'; // لنجهز المسار أيضاً

const App = () => {
    return (
        <> 
            <Header />
            <main className='py-3'>
                <Container>
                    <Routes>
                        {/* -------------------- المسارات العامة -------------------- */}
                        <Route path='/' element={<HomeScreen />} />
                        <Route path='/search/:keyword' element={<HomeScreen />} />
                        <Route path='/page/:pageNumber' element={<HomeScreen />} />
                        <Route path='/search/:keyword/page/:pageNumber' element={<HomeScreen />} />
                        {/* ... مسارات عامة أخرى ... */}
                        
                        {/* -------------------- مسارات المستخدم (المحمية) -------------------- */}
                        <Route path='' element={<PrivateRoute />}>
                            {/* ... مسارات المستخدم ... */}
                        </Route>

                        {/* -------------------- مسارات المسؤول (Admin) -------------------- */}
                        <Route path='' element={<AdminRoute />}>
                            {/* مسارات المنتجات */}
                            <Route path='/admin/productlist' element={<ProductListScreen />} />
                            <Route path='/admin/productlist/:pageNumber' element={<ProductListScreen />} />
                            <Route path='/admin/product/:id/edit' element={<ProductEditScreen />} />
                            
                            {/* 🔑 مسارات المستخدمين الجديدة */}
                            <Route path='/admin/userlist' element={<UserListScreen />} />
                            <Route path='/admin/user/:id/edit' element={<UserEditScreen />} />
                            
                            {/* مسارات الطلبات */}
                            <Route path='/admin/orderlist' element={<OrderListScreen />} />
                        </Route>
                        
                    </Routes>
                </Container>
            </main>
            <Footer />
        </> 
    );
};

export default App;
