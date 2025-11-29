// frontend/src/components/TopVendors.jsx
import React from 'react';
import { useGetTopVendorsQuery } from '../slices/usersApiSlice'; // 🔑 يجب إنشاء هذا الهوك
import { Row, Col, Card } from 'react-bootstrap';
import Loader from './Loader';

const TopVendors = () => {
    // 🔑 هذا الهوك يستدعي API: /api/users/topvendors
    const { data: vendors, isLoading, error } = useGetTopVendorsQuery();

    if (isLoading) return <Loader />;
    if (error) return null; // لا تعرض أي شيء في حالة الخطأ

    // عرض فقط أول 3 تجار
    const topVendors = vendors?.slice(0, 3) || []; 
    
    return (
        <div className='my-5'>
            <h2 className='text-center'>💎 أفضل التجار</h2>
            <Row className='mt-3'>
                {topVendors.map((vendor) => (
                    <Col key={vendor._id} md={4}>
                        <Card className='text-center p-3 shadow-sm'>
                            <div className='d-flex align-items-center justify-content-center mb-2'>
                                {/* افترض أن لديك حقل صورة للتاجر */}
                                <img 
                                    src={vendor.image || '/images/default-vendor.png'} 
                                    alt={vendor.name} 
                                    className='rounded-circle'
                                    style={{ width: '80px', height: '80px', objectFit: 'cover' }}
                                />
                            </div>
                            <h5 className='text-primary'>{vendor.name}</h5>
                            <p className='text-muted'>إجمالي المبيعات: ${vendor.totalSales.toFixed(2)}</p>
                        </Card>
                    </Col>
                ))}
            </Row>
        </div>
    );
};

export default TopVendors;
