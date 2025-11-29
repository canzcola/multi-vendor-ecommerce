// src/components/Product.jsx

import React from 'react';
import { Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Rating from './Rating'; // 🔑 تأكد من استيراد مكون التقييم

const Product = ({ product }) => {
    return (
        <Card className='my-3 p-3 rounded product-card-shadow'>
            
            {/* 1. صورة المنتج - رابط لصفحة التفاصيل */}
            <Link to={`/product/${product._id}`}>
                <Card.Img 
                    src={product.image} 
                    variant='top' 
                    className='product-image-fit' // 🔑 كلاس CSS مخصص لتنسيق الصورة
                />
            </Link>

            <Card.Body>
                
                {/* 2. اسم المنتج - رابط لصفحة التفاصيل */}
                <Link to={`/product/${product._id}`} className='product-title-link'>
                    <Card.Title as='div' className='product-title-truncate'>
                        {/* 🔑 نص مُختصر ليتناسب مع الكارت (مثل Noon) */}
                        <strong>{product.name}</strong>
                    </Card.Title>
                </Link>

                {/* 3. التقييم - أسفل الاسم مباشرة */}
                <Card.Text as='div' className='my-2'>
                    <Rating 
                        value={product.rating} 
                        text={`${product.numReviews} تقييم`} 
                    />
                </Card.Text>

                {/* 4. السعر - بارز بخط عريض وحجم أكبر */}
                <Card.Text as='h3' className='product-price-style'>
                    ${product.price}
                </Card.Text>

            </Card.Body>
        </Card>
    );
};

export default Product;
