// frontend/src/components/LatestProducts.jsx

import React from 'react';
import { Row, Col } from 'react-bootstrap';
import { useGetProductsQuery } from '../slices/productsApiSlice';
import Product from './Product';
import Loader from './Loader';

const LatestProducts = () => {
    // 💡 تمرير معامل للـ API لفرز المنتجات حسب التاريخ (سيعتمد على دعم الخلفية)
    const { 
        data: latestProductsData, 
        isLoading 
    } = useGetProductsQuery({ sortBy: 'createdAt', order: 'desc' }); 

    // 🔑 جلب أول 8 منتجات كأحدث منتجات (أو حسب الفلتر)
    const products = latestProductsData?.products?.slice(0, 8) || []; 

    return (
        <div className='my-5'>
            <h2 className='text-center mb-4'>🆕 أحدث المنتجات</h2>
            
            {isLoading ? (
                <Loader />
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

export default LatestProducts;
