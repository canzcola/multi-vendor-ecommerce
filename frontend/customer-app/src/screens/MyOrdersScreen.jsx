// frontend/src/screens/MyOrdersScreen.jsx

import React, { useEffect } from 'react';
import { LinkContainer } from 'react-router-bootstrap';
import { Table, Button, Row, Col } from 'react-bootstrap';
import { FaTimes } from 'react-icons/fa';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

// 🔑 افتراض استخدام هوك RTK Query لجلب طلبات المستخدم
import { useGetMyOrdersQuery } from '../slices/ordersApiSlice';
import Message from '../components/Message';
import Loader from '../components/Loader';

const MyOrdersScreen = () => {
  const navigate = useNavigate();
  // 1. 🔑 استخراج بيانات المستخدم
  const { userInfo } = useSelector((state) => state.auth);

  // 2. 🔑 جلب الطلبات: نستخدم ID المستخدم ونمنع (skip) الطلب إذا لم يكن userInfo موجوداً.
  const { data: orders, isLoading, error } = useGetMyOrdersQuery(
    userInfo?._id, 
    { skip: !userInfo } 
  );

  // 3. 🛡️ التحقق من المصادقة: إعادة توجيه المستخدم غير المسجل
  useEffect(() => {
    if (!userInfo) {
      navigate('/login');
    }
  }, [userInfo, navigate]);

  return (
    <Row>
      <Col md={12}>
        <h1>طلباتي</h1>
        
        {/* 4. معالجة حالات التحميل والخطأ */}
        {isLoading ? (
          <Loader />
        ) : error ? (
          // عرض رسالة خطأ آمنة
          <Message variant='danger'>
            {error?.data?.message || error.error}
          </Message>
        ) : (
          // 5. عرض الجدول
          <Table striped bordered hover responsive className='table-sm'>
            <thead>
              <tr>
                <th>المعرف</th>
                <th>التاريخ</th>
                <th>الإجمالي</th>
                <th>الدفع</th>
                <th>التسليم</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {/* 🔑 التكرار الآمن: orders هي مصفوفة مضمونة أو undefined (في حالة skip)، 
                   لذلك نستخدم ? للتأكد من أنها موجودة قبل map */}
              {orders?.map((order) => (
                <tr key={order._id}>
                  <td>{order._id}</td>
                  <td>{order.createdAt?.substring(0, 10)}</td>
                  <td>{order.totalPrice}</td>
                  <td>
                    {order.isPaid ? (
                      order.paidAt?.substring(0, 10)
                    ) : (
                      <FaTimes style={{ color: 'red' }} />
                    )}
                  </td>
                  <td>
                    {order.isDelivered ? (
                      order.deliveredAt?.substring(0, 10)
                    ) : (
                      <FaTimes style={{ color: 'red' }} />
                    )}
                  </td>
                  <td>
                    <LinkContainer to={`/order/${order._id}`}>
                      <Button className='btn-sm' variant='light'>
                        التفاصيل
                      </Button>
                    </LinkContainer>
                  </td>
                </tr>
              ))}
              {orders && orders.length === 0 && (
                <tr>
                    <td colSpan="6" className="text-center">
                        لم تقم بتقديم أي طلبات بعد.
                    </td>
                </tr>
              )}
            </tbody>
          </Table>
        )}
      </Col>
    </Row>
  );
};

export default MyOrdersScreen;
