// vendor-dashboard/src/screens/VendorOrderListScreen.jsx
import React from 'react';
import { Table, Button } from 'react-bootstrap';
import { FaTimes } from 'react-icons/fa';
import Message from '../components/Message';
import Loader from '../components/Loader';
import { useGetVendorOrdersQuery } from '../slices/vendorApiSlice';
import { LinkContainer } from 'react-router-bootstrap';

const VendorOrderListScreen = () => {
  // استخدام الـ Hook لجلب طلبات البائع من API
  const { data: orders, isLoading, error } = useGetVendorOrdersQuery();

  // دالة لتحديث حالة الطلب (مثال: تم شحن جزء من الطلب أو تم التوصيل)
  const updateDeliveryStatusHandler = (orderId) => {
    // هنا يجب إضافة دالة mutation في vendorApiSlice لتحديث حالة التوصيل
    // سيقوم البائع بتحديث حالة التوصيل للمنتجات الخاصة به داخل هذا الطلب
    alert(`بدء تحديث حالة التوصيل للطلب رقم: ${orderId}`);
    // يمكنك هنا عرض Modal أو صفحة لتعديل حالة الشحن لكل عنصر منتج يخص البائع
  };

  return (
    <>
      <h1>طلبات متجري</h1>
      {isLoading ? (
        <Loader />
      ) : error ? (
        // عرض رسالة خطأ واضحة
        <Message variant='danger'>
          {error?.data?.message || error.error}
        </Message>
      ) : (
        <Table striped bordered hover responsive className='table-sm'>
          <thead>
            <tr>
              <th>ID الطلب</th>
              <th>العميل</th>
              <th>تاريخ الطلب</th>
              <th>الإجمالي</th>
              <th>تم الدفع؟</th>
              <th>حالة التوصيل</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order._id}>
                <td>{order._id}</td>
                <td>{order.user && order.user.name}</td>
                <td>{order.createdAt.substring(0, 10)}</td>
                <td>{order.totalPrice.toFixed(2)} ريال</td>
                <td>
                  {order.isPaid ? (
                    order.paidAt.substring(0, 10)
                  ) : (
                    <FaTimes style={{ color: 'red' }} />
                  )}
                </td>
                <td>
                  {order.isDelivered ? (
                    order.deliveredAt.substring(0, 10)
                  ) : (
                    // يجب عرض حالة توصيل منتجات هذا البائع فقط داخل الطلب
                    // يتم عرض حالة التوصيل العامة للطلب للتوضيح هنا
                    <FaTimes style={{ color: 'red' }} />
                  )}
                </td>
                <td>
                  <LinkContainer to={`/order/${order._id}`}>
                    <Button variant='light' className='btn-sm'>
                      التفاصيل
                    </Button>
                  </LinkContainer>
                  {/* زر لتحديث حالة الشحن لمنتجات هذا البائع ضمن الطلب */}
                  <Button 
                    variant='success' 
                    className='btn-sm ms-2'
                    onClick={() => updateDeliveryStatusHandler(order._id)}
                  >
                    تحديث الشحن
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </>
  );
};

export default VendorOrderListScreen;
