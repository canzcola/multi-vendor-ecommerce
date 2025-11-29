// vendor-dashboard/src/screens/VendorOrderScreen.jsx
import React from 'react';
import { useParams } from 'react-router-dom';
import { Row, Col, ListGroup, Image, Card, Button } from 'react-bootstrap';
import Message from '../components/Message';
import Loader from '../components/Loader';
import { FaTimes, FaCheck } from 'react-icons/fa';

import {
  useGetVendorOrdersQuery, // سنستخدم جلب قائمة الطلبات ثم التصفية محلياً
  useUpdateOrderItemDeliveryStatusMutation 
} from '../slices/vendorApiSlice';

import { useSelector } from 'react-redux';

const VendorOrderScreen = () => {
  const { id: orderId } = useParams();
  const { vendorInfo } = useSelector((state) => state.auth); // بيانات البائع الحالي

  // 1. جلب جميع طلبات البائع (للحصول على تفاصيل الطلب المطلوب)
  const { data: allVendorOrders, isLoading, error, refetch } = useGetVendorOrdersQuery();
  
  // 2. دالة تحديث حالة التوصيل
  const [updateDeliveryStatus, { isLoading: loadingDeliver }] = useUpdateOrderItemDeliveryStatusMutation();
  
  // تصفية الطلب المطلوب من القائمة
  const order = allVendorOrders?.find(o => o._id === orderId);

  // 3. تحديد عناصر الطلب الخاصة بهذا البائع فقط
  const vendorOwnedItems = order?.orderItems.filter(item => 
      item.product && item.product.vendor && item.product.vendor._id === vendorInfo._id
  );

  // 4. معالج تحديث حالة التوصيل
  const deliverHandler = async (itemId, isDelivered) => {
    try {
      await updateDeliveryStatus({ orderId, itemId, isDelivered }).unwrap();
      refetch(); // إعادة جلب البيانات لتحديث الشاشة
      alert(`تم تحديث حالة توصيل العنصر بنجاح!`);
    } catch (err) {
      alert(`فشل التحديث: ${err?.data?.message || err.error}`);
    }
  };


  return isLoading ? (
    <Loader />
  ) : error ? (
    <Message variant='danger'>{error?.data?.message || error.error}</Message>
  ) : order ? (
    <>
      <h1>الطلب رقم: {order._id}</h1>
      <Row>
        <Col md={8}>
          <ListGroup variant='flush'>
            {/* معلومات العميل والشحن */}
            <ListGroup.Item>
              <h2>معلومات الشحن</h2>
              <p>
                <strong>الاسم: </strong> {order.user.name}
              </p>
              <p>
                <strong>الإيميل: </strong>{' '}
                <a href={`mailto:${order.user.email}`}>{order.user.email}</a>
              </p>
              <p>
                <strong>العنوان: </strong>
                {order.shippingAddress.address}, {order.shippingAddress.city}{' '}
                {order.shippingAddress.postalCode}, {order.shippingAddress.country}
              </p>
            </ListGroup.Item>
            
            {/* حالة الدفع (يمكن أن تكون عامة للطلب) */}
            <ListGroup.Item>
              <h2>حالة الدفع</h2>
              {order.isPaid ? (
                <Message variant='success'>تم الدفع في {order.paidAt.substring(0, 10)}</Message>
              ) : (
                <Message variant='danger'>لم يتم الدفع بعد</Message>
              )}
            </ListGroup.Item>
            
            {/* عناصر طلب البائع (المنتجات التي يمتلكها البائع) */}
            <ListGroup.Item>
              <h2>منتجات متجرك في هذا الطلب</h2>
              {vendorOwnedItems.length === 0 ? (
                <Message>لا توجد منتجات من متجرك في هذا الطلب.</Message>
              ) : (
                <ListGroup variant='flush'>
                  {vendorOwnedItems.map((item) => (
                    <ListGroup.Item key={item._id}>
                      <Row className='align-items-center'>
                        <Col md={1}>
                          <Image src={item.image} alt={item.name} fluid rounded />
                        </Col>
                        <Col>
                          {item.name}
                        </Col>
                        <Col md={4}>
                          {item.qty} x {item.price} ر.س = {(item.qty * item.price).toFixed(2)} ر.س
                        </Col>
                        <Col md={3}>
                           {/* حالة توصيل عنصر المنتج */}
                           {item.isDelivered ? (
                             <Message variant='success'>
                               <FaCheck /> تم التوصيل ({item.deliveredAt.substring(0, 10)})
                             </Message>
                           ) : (
                             <Message variant='warning'>
                               <FaTimes /> لم يتم التوصيل بعد
                             </Message>
                           )}
                        </Col>
                        <Col md={1}>
                          {/* زر التوصيل */}
                          {loadingDeliver && <Loader />}
                          {!item.isDelivered && (
                            <Button 
                              type='button' 
                              className='btn btn-success'
                              onClick={() => deliverHandler(item._id, true)}
                            >
                              إشارة كـ تم التوصيل
                            </Button>
                          )}
                        </Col>
                      </Row>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              )}
            </ListGroup.Item>
            
          </ListGroup>
        </Col>
        
        {/* ملخص الطلب (يمكن نقله لـ Col 4) */}
        <Col md={4}>
          <Card>
            <ListGroup variant='flush'>
              <ListGroup.Item>
                <h2>ملخص الطلب</h2>
              </ListGroup.Item>
              <ListGroup.Item>
                <Row>
                  <Col>الإجمالي (الطلب العام):</Col>
                  <Col>{order.totalPrice.toFixed(2)} ر.س</Col>
                </Row>
                <Row>
                  <Col>إجمالي منتجات متجرك:</Col>
                  <Col>
                    {vendorOwnedItems.reduce((acc, item) => acc + item.qty * item.price, 0).toFixed(2)} ر.س
                  </Col>
                </Row>
              </ListGroup.Item>
              
              {/* قسم خاص بإجراءات البائع (إمكانية إضافة زر طباعة الفاتورة لاحقاً) */}
              <ListGroup.Item className='d-grid'>
                <Button variant='info'>
                  طباعة فاتورة الشحن لمنتجات متجرك
                </Button>
              </ListGroup.Item>

            </ListGroup>
          </Card>
        </Col>
      </Row>
    </>
  ) : (
     <Message variant='info'>لا يمكن العثور على تفاصيل هذا الطلب ضمن طلباتك.</Message>
  );
};

export default VendorOrderScreen;
