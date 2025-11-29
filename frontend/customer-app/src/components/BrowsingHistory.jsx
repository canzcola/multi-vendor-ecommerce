// frontend/src/components/BrowsingHistory.jsx

import React from 'react';
import { Row, Col } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import { useGetHistoryQuery } from '../slices/usersApiSlice';
import Product from './Product';
import Loader from './Loader';
import Message from './Message';

const BrowsingHistory = () => {
    // تحقق من تسجيل دخول المستخدم
    const { userInfo } = useSelector((state) => state.auth);

    // 🔑 جلب سجل التصفح (Skip إذا لم يكن المستخدم مسجلاً)
    const { 
        data: historyData, 
        isLoading, 
        error 
    } = useGetHistoryQuery(undefined, { skip: !userInfo });

    const products = historyData?.products || [];

    // لا تعرض المكون إذا لم يكن المستخدم مسجلاً أو لا يوجد سجل
    if (!userInfo || products.length === 0) {
        return null; 
    }

    return (
        <div className='my-5'>
            <h2 className='text-center mb-4'>👁️ آخر المنتجات التي تصفحتها</h2>
            
            {isLoading ? (
                <Loader />
            ) : error ? (
                <Message variant='danger'>فشل تحميل السجل.</Message>
            ) : (
                <Row>
                    {products.map((product) => (
                        <Col key={product._id} sm={12} md={6} lg={4} xl={3} className='mb-4'>
                            <Product product={product} />
                        </Col>
                    ))}
                </Row>
            )}
        </div>
    );
};

export default BrowsingHistory;
