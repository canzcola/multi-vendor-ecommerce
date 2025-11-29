// vendor-dashboard/src/screens/VendorDashboardScreen.jsx
import React from 'react';
import { Card, Row, Col } from 'react-bootstrap';
import Message from '../components/Message'; // يجب إنشاء هذا المكون
import Loader from '../components/Loader'; // يجب إنشاء هذا المكون

const VendorDashboardScreen = () => {
  // هنا يتم جلب بيانات إحصائيات البائع عبر RTK Query
  const { data: stats, isLoading, error } = { data: null, isLoading: false, error: null }; // مثال مؤقت
  
  return (
    <>
      <h1>لوحة تحكم البائع</h1>

      {isLoading ? (
        <Loader />
      ) : error ? (
        <Message variant='danger'>خطأ: {error?.data?.message || error.error}</Message>
      ) : (
        <Row>
          <Col md={4} className='mb-3'>
            <Card className='text-center p-3'>
              <Card.Title>إجمالي المبيعات</Card.Title>
              <Card.Text as='h2' className='text-success'>
                {/* // يتم عرض البيانات الفعلية هنا
                {stats.totalSales} ريال 
                */}
                15,400 ريال
              </Card.Text>
            </Card>
          </Col>
          <Col md={4} className='mb-3'>
            <Card className='text-center p-3'>
              <Card.Title>عدد المنتجات</Card.Title>
              <Card.Text as='h2'>25</Card.Text>
            </Card>
          </Col>
          <Col md={4} className='mb-3'>
            <Card className='text-center p-3'>
              <Card.Title>الطلبات الجديدة</Card.Title>
              <Card.Text as='h2' className='text-warning'>7</Card.Text>
            </Card>
          </Col>
        </Row>
      )}
    </>
  );
};

export default VendorDashboardScreen;
