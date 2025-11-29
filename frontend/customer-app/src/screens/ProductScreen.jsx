// frontend/src/screens/ProductScreen.jsx

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Row, Col, Image, ListGroup, Card, Button, Form } from 'react-bootstrap';
import { FaHeart } from 'react-icons/fa'; // يفترض استيراد الأيقونات
import Loader from '../components/Loader';
import Message from '../components/Message';
import Rating from '../components/Rating';
import { useGetProductDetailsQuery } from '../slices/productsApiSlice';
import { addToCart } from '../slices/cartSlice';

// 🔑 استيراد Hook سجل التصفح
import { useAddToHistoryMutation } from '../slices/usersApiSlice'; 


const ProductScreen = () => {
    const { id: productId } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [qty, setQty] = useState(1);
    
    // 🔑 جلب تفاصيل المنتج
    const { 
        data: product, 
        isLoading, 
        error 
    } = useGetProductDetailsQuery(productId);

    // 🔑 تهيئة Mutation سجل التصفح
    const [addToHistory] = useAddToHistoryMutation();
    const { userInfo } = useSelector((state) => state.auth);


    // **********************************************
    // 🔑 منطق إضافة المنتج إلى سجل التصفح
    // **********************************************
    useEffect(() => {
        // يتم الإرسال فقط إذا كان المستخدم مسجلاً وتم جلب المنتج بنجاح
        if (userInfo && product) {
            addToHistory({ productId: product._id });
        }
    }, [product, userInfo, addToHistory]);
    // **********************************************


    const addToCartHandler = () => {
        dispatch(addToCart({ ...product, qty }));
        navigate('/cart');
    };

    return (
        <>
            <Link className='btn btn-light my-3' to='/'>
                العودة للصفحة الرئيسية
            </Link>
            
            {isLoading ? (
                <Loader />
            ) : error ? (
                <Message variant='danger'>{error?.data?.message || error.error}</Message>
            ) : (
                <Row>
                    {/* ... (باقي منطق العرض لـ ProductScreen) */}
                    <Col md={6}>
                        <Image src={product.image} alt={product.name} fluid />
                    </Col>
                    <Col md={3}>
                        <ListGroup variant='flush'>
                            <ListGroup.Item>
                                <h3>{product.name}</h3>
                            </ListGroup.Item>
                            <ListGroup.Item>
                                <Rating 
                                    value={product.rating} 
                                    text={`${product.numReviews} تقييم`} 
                                />
                            </ListGroup.Item>
                            <ListGroup.Item>السعر: ${product.price}</ListGroup.Item>
                            <ListGroup.Item>الوصف: {product.description}</ListGroup.Item>
                        </ListGroup>
                    </Col>
                    <Col md={3}>
                        <Card>
                            <ListGroup variant='flush'>
                                {/* ... (تفاصيل السعر والحالة) ... */}
                                <ListGroup.Item>
                                    <Row>
                                        <Col>السعر:</Col>
                                        <Col><strong>${product.price}</strong></Col>
                                    </Row>
                                </ListGroup.Item>
                                <ListGroup.Item>
                                    <Row>
                                        <Col>الحالة:</Col>
                                        <Col>
                                            {product.countInStock > 0 ? 'متوفر' : 'غير متوفر'}
                                        </Col>
                                    </Row>
                                </ListGroup.Item>

                                {/* حقل الكمية */}
                                {product.countInStock > 0 && (
                                    <ListGroup.Item>
                                        <Row>
                                            <Col>الكمية:</Col>
                                            <Col>
                                                <Form.Control
                                                    as='select'
                                                    value={qty}
                                                    onChange={(e) => setQty(Number(e.target.value))}
                                                >
                                                    {[...Array(product.countInStock).keys()].map((x) => (
                                                        <option key={x + 1} value={x + 1}>
                                                            {x + 1}
                                                        </option>
                                                    ))}
                                                </Form.Control>
                                            </Col>
                                        </Row>
                                    </ListGroup.Item>
                                )}

                                {/* زر الإضافة إلى السلة */}
                                <ListGroup.Item>
                                    <Button
                                        className='btn-block'
                                        type='button'
                                        disabled={product.countInStock === 0}
                                        onClick={addToCartHandler}
                                    >
                                        أضف إلى السلة
                                    </Button>
                                    <Button className='btn-block mt-2 btn-outline-danger' type='button'>
                                        <FaHeart /> أضف للمفضلة
                                    </Button>
                                </ListGroup.Item>
                            </ListGroup>
                        </Card>
                    </Col>
                </Row>
            )}
            
            {/* ... (منطقة التقييمات) ... */}
        </>
    );
};

export default ProductScreen;
