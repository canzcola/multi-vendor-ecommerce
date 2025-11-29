// frontend/src/components/CategoryList.jsx

import React from 'react';
import { Row, Col, Card } from 'react-bootstrap';
// ... افترض أن لديك هوك لجلب الأقسام
// import { useGetCategoriesQuery } from '../slices/categoriesApiSlice'; 

const categories = [
    { name: 'إلكترونيات', icon: '📱' },
    { name: 'أزياء', icon: '👗' },
    { name: 'منزل وحديقة', icon: '🏡' }
];

const CategoryList = () => {
    // const { data: categories = [] } = useGetCategoriesQuery();
    
    return (
        <div className='my-5 text-center'>
            <h2>📦 تصفح الأقسام</h2>
            <Row className='mt-3'>
                {categories.map((cat, index) => (
                    <Col key={index} md={4} className='mb-3'>
                        <Card className='p-3 category-card'>
                            <h3>{cat.icon}</h3>
                            <p className='fw-bold'>{cat.name}</p>
                        </Card>
                    </Col>
                ))}
            </Row>
        </div>
    );
};

export default CategoryList;
