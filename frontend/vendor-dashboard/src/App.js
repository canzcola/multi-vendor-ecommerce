// vendor-dashboard/src/App.js (المحدَّث)
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Container } from 'react-bootstrap';

// المكونات (يفترض وجودها)
import Header from './components/VendorHeader';
import Footer from './components/VendorFooter';
import VendorRoute from './components/VendorRoute'; // حماية المسار

// الشاشات
import DashboardScreen from './screens/VendorDashboardScreen';
import ProductListScreen from './screens/VendorProductListScreen';
import ProductEditScreen from './screens/VendorProductEditScreen';
import OrderListScreen from './screens/VendorOrderListScreen';
import VendorOrderScreen from './screens/VendorOrderScreen'; // شاشة تفاصيل طلب البائع
import ProfileScreen from './screens/VendorProfileScreen';
import LoginScreen from './screens/LoginScreen';

const App = () => {
  return (
    <>
      <Header />
      <main className='py-3'>
        <Container>
          <Routes>
            <Route path='/login' element={<LoginScreen />} />

            {/* مسارات البائع الخاصة (محمية بـ VendorRoute) */}
            <Route path='' element={<VendorRoute />}>
              <Route index={true} path='/' element={<DashboardScreen />} />
              <Route path='/profile' element={<ProfileScreen />} />

              {/* مسارات المنتجات */}
              <Route path='/products' element={<ProductListScreen />} />
              <Route path='/products/:id/edit' element={<ProductEditScreen />} />
              <Route path='/create-product' element={<ProductEditScreen />} /> {/* مسار الإنشاء */}
              
              {/* مسارات الطلبات */}
              <Route path='/orders' element={<OrderListScreen />} />
              <Route path='/order/:id' element={<VendorOrderScreen />} /> {/* المسار الجديد لتفاصيل الطلب */}
            </Route>
            
          </Routes>
        </Container>
      </main>
      <Footer />
    </>
  );
};

export default App;
