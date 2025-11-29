import React, { useState, useEffect } from 'react';
import { Table, Form, Button, Row, Col, ListGroup, Nav } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { FaTimes } from 'react-icons/fa';
import { toast } from 'react-toastify';
import Message from '../components/Message';
import Loader from '../components/Loader';

// 🔑 افتراض توفير هذه الـ Hooks في ملفات Slices
import { useProfileMutation } from '../slices/usersApiSlice'; 
import { useGetMyOrdersQuery } from '../slices/ordersApiSlice';
import { setCredentials } from '../slices/authSlice';
import { useSearchParams, Link } from 'react-router-dom';


const ProfileScreen = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const dispatch = useDispatch();
    const { userInfo } = useSelector((state) => state.auth);

    // جلب معامل 'tab' من URL لتحديد التبويب النشط
    const [searchParams] = useSearchParams();
    const activeTab = searchParams.get('tab') || 'profile';

    // 1. دالة تحديث الملف الشخصي
    const [updateProfile, { isLoading: loadingUpdate }] = useProfileMutation();

    // 2. دالة جلب طلبات المستخدم
    const { data: orders, isLoading: loadingOrders, error: errorOrders } = useGetMyOrdersQuery();

    // تعبئة النموذج ببيانات المستخدم الحالية
    useEffect(() => {
        if (userInfo) {
            setName(userInfo.name);
            setEmail(userInfo.email);
        }
    }, [userInfo]);

    // 🔑 دالة تحديث الملف الشخصي
    const submitHandler = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            toast.error('كلمة المرور وتأكيد كلمة المرور غير متطابقتين');
        } else {
            try {
                const res = await updateProfile({ 
                    _id: userInfo._id, 
                    name, 
                    email, 
                    password 
                }).unwrap();
                
                dispatch(setCredentials({ ...res }));
                toast.success('تم تحديث الملف الشخصي بنجاح');
            } catch (err) {
                toast.error(err?.data?.message || err.error);
            }
        }
    };

    return (
        <Row>
            {/* ----------------------------------- */}
            {/* العمود الأيمن: نموذج التحديث والروابط */}
            {/* ----------------------------------- */}
            <Col md={3}>
                <h2 className='text-center'>الإعدادات</h2>
                <Nav variant="pills" className="flex-column">
                    {/* رابط تعديل الملف الشخصي */}
                    <Nav.Item>
                        <Nav.Link 
                            as={Link} 
                            to="/profile?tab=profile"
                            active={activeTab === 'profile'}
                        >
                            تحديث الملف الشخصي
                        </Nav.Link>
                    </Nav.Item>

                    {/* ✅✅ رابط عرض الطلبات (تم تمريره كسلسلة نصية كاملة) ✅✅ */}
                    <Nav.Item>
                        {/* 🔑 تم حل مشكلة LinkContainer عبر استخدام المسار كسلسلة نصية بسيطة */}
                        <Nav.Link 
                            as={Link} 
                            to="/profile?tab=orders"
                            active={activeTab === 'orders'}
                        >
                            طلباتي
                        </Nav.Link>
                    </Nav.Item>
                </Nav>
            </Col>

            {/* ----------------------------------- */}
            {/* العمود الأيسر: محتوى التبويبات */}
            {/* ----------------------------------- */}
            <Col md={9}>
                {/* 1. تبويب تحديث الملف الشخصي */}
                {activeTab === 'profile' && (
                    <ListGroup className='my-3 p-3'>
                        <h1>تحديث الملف الشخصي</h1>
                        {loadingUpdate && <Loader />}
                        
                        <Form onSubmit={submitHandler}>
                            <Form.Group className='my-2' controlId='name'>
                                <Form.Label>الاسم</Form.Label>
                                <Form.Control
                                    type='name'
                                    placeholder='أدخل الاسم'
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                ></Form.Control>
                            </Form.Group>

                            <Form.Group className='my-2' controlId='email'>
                                <Form.Label>البريد الإلكتروني</Form.Label>
                                <Form.Control
                                    type='email'
                                    placeholder='أدخل البريد الإلكتروني'
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                ></Form.Control>
                            </Form.Group>

                            <Form.Group className='my-2' controlId='password'>
                                <Form.Label>كلمة المرور</Form.Label>
                                <Form.Control
                                    type='password'
                                    placeholder='أدخل كلمة المرور'
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                ></Form.Control>
                            </Form.Group>

                            <Form.Group className='my-2' controlId='confirmPassword'>
                                <Form.Label>تأكيد كلمة المرور</Form.Label>
                                <Form.Control
                                    type='password'
                                    placeholder='تأكيد كلمة المرور'
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                ></Form.Control>
                            </Form.Group>

                            <Button type='submit' variant='primary'>
                                تحديث
                            </Button>
                        </Form>
                    </ListGroup>
                )}

                {/* 2. تبويب الطلبات */}
                {activeTab === 'orders' && (
                    <ListGroup className='my-3 p-3'>
                        <h1>طلباتي</h1>
                        {loadingOrders ? (
                            <Loader />
                        ) : errorOrders ? (
                            <Message variant='danger'>{errorOrders?.data?.message || errorOrders.error}</Message>
                        ) : (
                            <Table striped hover responsive className='table-sm'>
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>التاريخ</th>
                                        <th>الإجمالي</th>
                                        <th>مدفوع</th>
                                        <th>موصَّل</th>
                                        <th></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {orders.map((order) => (
                                        <tr key={order._id}>
                                            <td>{order._id}</td>
                                            <td>{order.createdAt.substring(0, 10)}</td>
                                            <td>${order.totalPrice}</td>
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
                                </tbody>
                            </Table>
                        )}
                    </ListGroup>
                )}
            </Col>
        </Row>
    );
};

export default ProfileScreen;
