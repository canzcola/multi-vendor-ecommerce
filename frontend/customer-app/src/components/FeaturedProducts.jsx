// frontend/src/components/FeaturedProducts.jsx

import React from 'react';
import { Row, Col } from 'react-bootstrap';
// 🔑 استيراد الـ Hook العام لجلب المنتجات
import { useGetProductsQuery } from '../slices/productsApiSlice'; 
import Product from './Product';
import Loader from './Loader';
// 🔑 تم استيراد مكون الرسائل لحل خطأ 'Message' is not defined
import Message from './Message'; 

const FeaturedProducts = () => {
    
    // 1. 🔑 استدعاء الـ Hook واستخراج جميع المتغيرات اللازمة
    const { 
        data: allProductsData, 
        isLoading, // 🔑 تم استخراجه لحل خطأ 'isLoading is not defined'
        error      // 🔑 تم استخراجه لحل خطأ 'error is not defined'
    } = useGetProductsQuery({}); 
    // 💡 يمكن هنا تمرير فلتر محدد للخلفية: useGetProductsQuery({ isFeatured: true })

    // 2. جلب 4 منتجات من القائمة كمنتجات مميزة (افتراضياً)
    const featuredProducts = allProductsData?.products?.slice(0, 4) || []; 

    return (
        <div className='my-5'>
            <h2 className='mb-4'>✨ المنتجات المميزة</h2>
            
            {/* 3. منطق التحميل والخطأ */}
            {isLoading ? (
                <Loader />
            ) : error ? (
                <Message variant='danger'>
                    {/* عرض رسالة الخطأ من الخلفية أو خطأ عام */}
                    فشل تحميل المنتجات المميزة: {error?.data?.message || error.error}
                </Message>
            ) : (
                // 4. عرض المنتجات
                <Row>
                    {featuredProducts.map((product) => (
                        <Col key={product._id} sm={12} md={6} lg={4} xl={3} className='mb-4'>
                            <Product product={product} />
                        </Col>
                    ))}
                    {featuredProducts.length === 0 && (
                         <Message variant='info'>لا توجد منتجات مميزة لعرضها حاليًا.</Message>
                    )}
                </Row>
            )}
        </div>
    );
};

export default FeaturedProducts;
