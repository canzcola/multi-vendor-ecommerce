// frontend/src/components/BestsellerProducts.jsx

import React from 'react';
import { Row, Col } from 'react-bootstrap';
import Message from './Message';
import Loader from './Loader';
import Product from './Product'; // يجب أن يكون هذا المكون موجوداً
import { useGetBestsellersQuery } from '../slices/productsApiSlice'; 

const BestsellerProducts = () => {
    
    // استخدام الـ Hook لجلب البيانات
    const { 
        data: products = [], // تعيين قيمة ابتدائية لضمان عدم حدوث خطأ عند الجلب لأول مرة
        isLoading, 
        error 
    } = useGetBestsellersQuery();

    return (
        <div className='my-5'>
            <h3 className='text-center mb-4'>🔥 المنتجات الأكثر مبيعاً 🔥</h3>
            
            {isLoading ? (
                <Loader />
            ) : error ? (
                <Message variant='danger'>
                    {error?.data?.message || error.error}
                </Message>
            ) : products.length === 0 ? (
                <Message variant='info'>لا توجد منتجات مُصنَّفة كأكثر مبيعاً حالياً.</Message>
            ) : (
                <Row>
                    {products.map((product) => (
                        <Col key={product._id} sm={12} md={6} lg={4} xl={3} className='mb-3'>
                            <Product product={product} /> 
                        </Col>
                    ))}
                </Row>
            )}
        </div>
    );
};

export default BestsellerProducts;
