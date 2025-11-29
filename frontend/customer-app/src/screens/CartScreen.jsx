// src/screens/CartScreen.jsx

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Row, Col, ListGroup, Image, Form, Button, Card } from 'react-bootstrap';
import { FaTrash } from 'react-icons/fa';
import Message from '../components/Message'; // افترض وجود مكون رسالة بسيط
import { addToCart, removeFromCart } from '../slices/cartSlice'; 
import { toast } from 'react-toastify';

const CartScreen = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // 🔑 جلب حالة سلة التسوق من Redux Store
  const cart = useSelector((state) => state.cart);
  const { cartItems, itemsPrice, shippingPrice, taxPrice, totalPrice } = cart;

  // دالة لتغيير الكمية (تستخدم نفس action الإضافة)
  const addToCartHandler = async (product, qty) => {
    dispatch(addToCart({ ...product, qty }));
    // لا نحتاج لـ toast هنا لأن التغيير مرئي مباشرة
  };

  // دالة لإزالة العنصر
  const removeFromCartHandler = async (id) => {
    dispatch(removeFromCart(id));
    toast.info('تم إزالة المنتج من السلة');
  };

  // دالة لمعالجة الانتقال لصفحة الدفع
  const checkoutHandler = () => {
    // 🔑 سنقوم بإعادة توجيه المستخدم لصفحة تسجيل الدخول أولاً
    // ومن ثم لصفحة الشحن (shipping) إذا كان مسجلاً للدخول
    navigate('/login?redirect=/shipping');
  };

  return (
    <Row>
      <Col md={8}>
        <h1 style={{ marginBottom: '20px' }}>سلة التسوق</h1>
        {cartItems.length === 0 ? (
          // رسالة في حالة أن السلة فارغة
          <Message>
            سلة التسوق فارغة <Link to='/'>العودة للتسوق</Link>
          </Message>
        ) : (
          // عرض العناصر في حالة وجودها
          <ListGroup variant='flush'>
            {cartItems.map((item) => (
              <ListGroup.Item key={item._id}>
                <Row>
                  
                  {/* الصورة */}
                  <Col md={2}>
                    <Image src={item.image} alt={item.name} fluid rounded />
                  </Col>
                  
                  {/* اسم المنتج (رابط) */}
                  <Col md={3}>
                    <Link to={`/product/${item._id}`}>{item.name}</Link>
                  </Col>
                  
                  {/* السعر */}
                  <Col md={2}>
                    {item.price} ر.س.
                  </Col>
                  
                  {/* اختيار الكمية */}
                  <Col md={2}>
                    <Form.Control
                      as='select'
                      value={item.qty}
                      onChange={(e) => 
                        addToCartHandler(item, Number(e.target.value))
                      }
                    >
                      {[...Array(item.countInStock).keys()].map((x) => (
                        <option key={x + 1} value={x + 1}>
                          {x + 1}
                        </option>
                      ))}
                    </Form.Control>
                  </Col>
                  
                  {/* زر الحذف */}
                  <Col md={2}>
                    <Button 
                      type='button' 
                      variant='light' 
                      onClick={() => removeFromCartHandler(item._id)}
                    >
                      <FaTrash />
                    </Button>
                  </Col>

                </Row>
              </ListGroup.Item>
            ))}
          </ListGroup>
        )}
      </Col>

      {/* عمود ملخص الطلب (الجانب الأيسر) */}
      <Col md={4}>
        <Card>
          <ListGroup variant='flush'>
            
            <ListGroup.Item>
              <h2>
                ملخص الطلب ({cartItems.reduce((acc, item) => acc + item.qty, 0)}{' '}
                عناصر)
              </h2>
              {/* عرض سعر العناصر فقط (قبل الشحن والضريبة) */}
              {itemsPrice} ر.س.
            </ListGroup.Item>

            <ListGroup.Item>
              <Button
                type='button'
                className='btn-block'
                disabled={cartItems.length === 0}
                onClick={checkoutHandler}
              >
                المتابعة لإنهاء الطلب
              </Button>
            </ListGroup.Item>
          </ListGroup>
        </Card>
      </Col>
    </Row>
  );
};

export default CartScreen;
