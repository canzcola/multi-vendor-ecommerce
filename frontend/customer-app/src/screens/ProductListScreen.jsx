// frontend/src/screens/ProductListScreen.jsx

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom'; // 🔑 استخدام useSearchParams
import { Row, Col, Button, Card } from 'react-bootstrap';
import { FaFilter } from 'react-icons/fa'; // أيقونة الفلتر
import Product from '../components/Product';
import Loader from '../components/Loader';
import Message from '../components/Message';
import Paginate from '../components/Paginate'; 
import AdvancedFilter from '../components/AdvancedFilter'; // 🔑 استيراد الفلتر المتقدم
import { useGetProductsQuery } from '../slices/productsApiSlice';

const ProductListScreen = () => {
    // 🔑 استخدام useSearchParams لمعالجة معايير URL (Query Params)
    const [searchParams, setSearchParams] = useSearchParams(); 
    
    const [showFilter, setShowFilter] = useState(true); // حالة لإظهار/إخفاء الفلتر

    // استخلاص المتغيرات من الـ URL
    const keyword = searchParams.get('keyword') || '';
    const category = searchParams.get('category') || '';
    const brand = searchParams.get('brand') || '';
    const minPrice = searchParams.get('minPrice') || '';
    const maxPrice = searchParams.get('maxPrice') || '';
    const rating = searchParams.get('rating') || '';
    const pageNumber = searchParams.get('pageNumber') || 1; 

    // 🔑 تمرير جميع المتغيرات المستخلصة إلى الـ Hook
    const { data, isLoading, error } = useGetProductsQuery({ 
        keyword, 
        pageNumber,
        category, 
        brand,
        minPrice,
        maxPrice,
        rating
    });

    const products = data?.products || [];
    const page = data?.page || 1;
    const pages = data?.pages || 1;

    // دالة لتغيير حالة الفلتر
    const toggleFilter = () => {
        setShowFilter(!showFilter);
    };

    // دالة لتطبيق الفلترة (تُمرر إلى AdvancedFilter)
    const applyFilterHandler = (filters) => {
        // تحديث الـ URL بمعايير الفلترة الجديدة
        const newParams = {};

        // نسخ جميع الفلاتر الموجودة في الـ filters object
        Object.keys(filters).forEach(key => {
            if (filters[key]) {
                newParams[key] = filters[key];
            }
        });
        
        // إزالة رقم الصفحة عند تطبيق فلتر جديد
        if(searchParams.get('pageNumber')) {
            searchParams.delete('pageNumber');
        }

        setSearchParams(newParams); // تحديث URL
    };


    return (
        <>
            <h1 className='text-center mb-4'>
                {category ? `منتجات قسم: ${category}` : 'جميع المنتجات'}
            </h1>
            
            <Row>
                {/* عمود الفلتر المتقدم */}
                <Col md={showFilter ? 3 : 1} className='mb-3'>
                    <Button variant='dark' onClick={toggleFilter} className='mb-3 w-100'>
                        <FaFilter /> {showFilter ? 'إخفاء الفلتر' : 'إظهار الفلتر'}
                    </Button>
                    
                    {/* 🔑 عرض مكون الفلتر */}
                    {showFilter && (
                        <Card className='p-3'>
                            <AdvancedFilter 
                                currentFilters={{ category, brand, minPrice, maxPrice, rating }} 
                                applyFilter={applyFilterHandler} 
                            />
                        </Card>
                    )}
                </Col>

                {/* عمود المنتجات */}
                <Col md={showFilter ? 9 : 11}>
                    {isLoading ? (
                        <Loader />
                    ) : error ? (
                        <Message variant='danger'>{error?.data?.message || error.error}</Message>
                    ) : products.length === 0 ? (
                        <Message variant='info'>لا يوجد منتجات تطابق معايير البحث.</Message>
                    ) : (
                        <>
                            <Row>
                                {products.map((product) => (
                                    <Col key={product._id} sm={12} md={6} lg={4} xl={4} className='mb-4'>
                                        <Product product={product} />
                                    </Col>
                                ))}
                            </Row>
                            <Paginate 
                                pages={pages} 
                                page={page} 
                                // تمرير معايير الفلترة للحفاظ عليها عند التصفح
                                category={category}
                                keyword={keyword}
                                brand={brand}
                                minPrice={minPrice}
                                maxPrice={maxPrice}
                                rating={rating}
                            />
                        </>
                    )}
                </Col>
            </Row>
        </>
    );
};

export default ProductListScreen;
