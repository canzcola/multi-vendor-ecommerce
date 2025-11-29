import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Button, Row, Col, ListGroup, Image, Card } from 'react-bootstrap';
import { toast } from 'react-toastify';
import Message from '../components/Message';
import Loader from '../components/Loader';
import CheckoutSteps from '../components/CheckoutSteps';
import { useCreateOrderMutation } from '../slices/ordersApiSlice'; // 🔑 يجب توفير هذا الـ Hook
import { clearCartItems } from '../slices/cartSlice'; // 🔑 يجب توفير هذا الإجراء

const PlaceOrderScreen = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const cart = useSelector((state) => state.cart);

    // 🔑 التأكد من إعداد دوال حساب الأسعار في cartSlice
    // في حالة عدم تعريفها، يجب حسابها هنا:
    const addDecimals = (num) => {
        return (Math.round(num * 100) / 100).toFixed(2);
    };

    // حساب الأسعار المجمعة هنا لضمان وجودها
    cart.itemsPrice = addDecimals(
        cart.cartItems.reduce((acc, item) => acc + item.price * item.qty, 0)
    );
    cart.shippingPrice = addDecimals(cart.itemsPrice > 100 ? 0 : 10); // شحن مجاني إذا كان الإجمالي > $100
    cart.taxPrice = addDecimals(Number((0.15 * cart.itemsPrice).toFixed(2))); // ضريبة 15%
    cart.totalPrice = (
        Number(cart.itemsPrice) +
        Number(cart.shippingPrice) +
        Number(cart.taxPrice)
    ).toFixed(2);

    // 🔑 جلب الـ Hook الخاص بإنشاء الطلب
    const [createOrder, { isLoading, error }] = useCreateOrderMutation();

    // التحقق من وجود خطوات الشحن والدفع قبل التقديم
    useEffect(() => {
        if (!cart.shippingAddress.address) {
            navigate('/shipping');
        } else if (!cart.paymentMethod) {
            navigate('/payment');
        }
    }, [cart.paymentMethod, cart.shippingAddress.address, navigate]);


    const placeOrderHandler = async () => {
        try {
            const res = await createOrder({
                orderItems: cart.cartItems,
                shippingAddress: cart.shippingAddress,
                paymentMethod: cart.paymentMethod,
                itemsPrice: cart.itemsPrice,
                shippingPrice: cart.shippingPrice,
                taxPrice: cart.taxPrice,
                totalPrice: cart.totalPrice,
            }).unwrap();

            // مسح سلة التسوق والتوجيه إلى صفحة الطلب
            dispatch(clearCartItems());
            navigate(`/order/${res._id}`);

        } catch (err) {
            toast.error(err?.data?.message || err.error);
        }
    };

    return (
        <>
            <CheckoutSteps step1 step2 step3 step4 />
            <Row>
                {/* ---------------------------------------------------- */}
                {/* العمود الأيمن: تفاصيل الطلب */}
                {/* ---------------------------------------------------- */}
                <Col md={8}>
                    <ListGroup variant='flush'>
                        {/* 1. قسم الشحن */}
                        <ListGroup.Item>
                            <h2>الشحن</h2>
                            <p>
                                <strong>العنوان: </strong>
                                {cart.shippingAddress.address}, {cart.shippingAddress.city},{' '}
                                {cart.shippingAddress.postalCode}, {cart.shippingAddress.country}
                            </p>
                        </ListGroup.Item>

                        {/* 2. قسم الدفع */}
                        <ListGroup.Item>
                            <h2>طريقة الدفع</h2>
                            <p>
                                <strong>الطريقة: </strong>
                                {cart.paymentMethod}
                            </p>
                        </ListGroup.Item>

                        {/* 3. قسم المنتجات */}
                        <ListGroup.Item>
                            <h2>المنتجات المطلوبة</h2>
                            {cart.cartItems.length === 0 ? (
                                <Message>سلة التسوق فارغة</Message>
                            ) : (
                                <ListGroup variant='flush'>
                                    {cart.cartItems.map((item, index) => (
                                        <ListGroup.Item key={index}>
                                            <Row>
                                                <Col md={1}>
                                                    <Image
                                                        src={item.image}
                                                        alt={item.name}
                                                        fluid
                                                        rounded
                                                    />
                                                </Col>
                                                <Col>
                                                    <Link to={`/product/${item.product}`}>
                                                        {item.name}
                                                    </Link>
                                                </Col>
                                                <Col md={4}>
                                                    {item.qty} x ${item.price} = ${addDecimals(item.qty * item.price)}
                                                </Col>
                                            </Row>
                                        </ListGroup.Item>
                                    ))}
                                </ListGroup>
                            )}
                        </ListGroup.Item>
                    </ListGroup>
                </Col>

                {/* ---------------------------------------------------- */}
                {/* العمود الأيسر: ملخص الطلب والزر */}
                {/* ---------------------------------------------------- */}
                <Col md={4}>
                    <Card>
                        <ListGroup variant='flush'>
                            <ListGroup.Item>
                                <h2>ملخص الطلب</h2>
                            </ListGroup.Item>

                            {/* سعر المنتجات */}
                            <ListGroup.Item>
                                <Row>
                                    <Col>المنتجات:</Col>
                                    <Col>${cart.itemsPrice}</Col>
                                </Row>
                            </ListGroup.Item>

                            {/* سعر الشحن */}
                            <ListGroup.Item>
                                <Row>
                                    <Col>الشحن:</Col>
                                    <Col>${cart.shippingPrice}</Col>
                                </Row>
                            </ListGroup.Item>

                            {/* الضريبة */}
                            <ListGroup.Item>
                                <Row>
                                    <Col>الضريبة (15%):</Col>
                                    <Col>${cart.taxPrice}</Col>
                                </Row>
                            </ListGroup.Item>

                            {/* الإجمالي الكلي */}
                            <ListGroup.Item>
                                <Row>
                                    <Col>
                                        <strong>الإجمالي الكلي:</strong>
                                    </Col>
                                    <Col>
                                        <strong>${cart.totalPrice}</strong>
                                    </Col>
                                </Row>
                            </ListGroup.Item>

                            {/* رسائل الخطأ */}
                            <ListGroup.Item>
                                {error && <Message variant='danger'>{error.data.message || error.error}</Message>}
                            </ListGroup.Item>

                            {/* زر تقديم الطلب */}
                            <ListGroup.Item>
                                <Button
                                    type='button'
                                    className='btn-block w-100'
                                    disabled={cart.cartItems.length === 0 || isLoading}
                                    onClick={placeOrderHandler}
                                >
                                    إتمام وتقديم الطلب
                                </Button>
                                {isLoading && <Loader />}
                            </ListGroup.Item>
                        </ListGroup>
                    </Card>
                </Col>
            </Row>
        </>
    );
};

export default PlaceOrderScreen;
