// src/components/CategoryFilter.jsx

import React from 'react';
import { Button, Row, Col } from 'react-bootstrap';
import { Link, useParams } from 'react-router-dom';
import { useGetUniqueCategoriesQuery } from '../slices/productsApiSlice';
import Loader from './Loader';
import Message from './Message';

const CategoryFilter = () => {
    // جلب قائمة الفئات من الـ API
    const { data: categories, isLoading, error } = useGetUniqueCategoriesQuery();
    
    // الفئة الحالية في الـ URL
    const { category: currentCategory, keyword } = useParams(); 

    if (isLoading) return <Loader />;
    if (error) return <Message variant='danger'>فشل تحميل الفئات</Message>;
    
    return (
        <div className='mb-4 p-3 bg-light rounded shadow-sm category-filter-bar'>
            <h5 className='mb-3 text-primary'>تصفية المنتجات:</h5>
            <Row className='g-2'>
                {/* 1. زر عرض جميع المنتجات */}
                <Col xs={6} sm={4} md={3} lg={2} xl={2}>
                    <Link to='/' className='w-100'>
                        <Button 
                            // يتم تفعيله إذا لم تكن هناك فئة أو كلمة بحث
                            variant={!currentCategory && !keyword ? 'primary' : 'outline-secondary'}
                            className='w-100 category-filter-btn'
                        >
                            الكل
                        </Button>
                    </Link>
                </Col>

                {/* 2. أزرار الفئات المستخلصة */}
                {categories.map((category) => (
                    <Col key={category} xs={6} sm={4} md={3} lg={2} xl={2}>
                        {/* بناء المسار: إذا كنا في وضع البحث، نحافظ على الكلمة المفتاحية */}
                        <Link 
                            to={`/category/${category}${keyword ? `/search/${keyword}` : ''}`}
                            className='w-100'
                        >
                            <Button 
                                variant={currentCategory === category ? 'primary' : 'outline-secondary'}
                                className='w-100 category-filter-btn'
                            >
                                {category}
                            </Button>
                        </Link>
                    </Col>
                ))}
            </Row>
        </div>
    );
};

export default CategoryFilter;
