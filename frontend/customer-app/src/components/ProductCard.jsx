// src/components/ProductCard.jsx

import React from 'react';
import { Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  return (
    <Card className='my-3 p-3 rounded'>
      {/* 1. رابط إلى صفحة تفاصيل المنتج */}
      <Link to={`/product/${product._id}`}>
        <Card.Img src={product.image} variant='top' style={{ height: '200px', objectFit: 'contain' }} />
      </Link>

      <Card.Body>
        {/* 2. اسم المنتج */}
        <Link to={`/product/${product._id}`}>
          <Card.Title as='div' className='product-title'>
            <strong>{product.name}</strong>
          </Card.Title>
        </Link>

        {/* 3. تصنيف المنتج (يمكن إضافة مكون التقييم هنا لاحقاً) */}
        <Card.Text as='div'>
          {product.category}
        </Card.Text>

        {/* 4. سعر المنتج */}
        <Card.Text as='h3' className='mt-2'>
          {product.price.toFixed(2)} ر.س.
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

export default ProductCard;
