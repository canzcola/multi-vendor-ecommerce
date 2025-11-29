import React, { useState } from 'react';
import { Form, Button } from 'react-bootstrap';
import FormContainer from '../components/FormContainer';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { saveShippingAddress } from '../slices/cartSlice';
import CheckoutSteps from '../components/CheckoutSteps'; // 🔑 مكون خطوات الدفع

const ShippingScreen = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    
    const cart = useSelector((state) => state.cart);
    const { shippingAddress } = cart;

    // حالة المكون المحلي (يتم تعبئتها من Redux)
    const [address, setAddress] = useState(shippingAddress?.address || '');
    const [city, setCity] = useState(shippingAddress?.city || '');
    const [postalCode, setPostalCode] = useState(shippingAddress?.postalCode || '');
    const [country, setCountry] = useState(shippingAddress?.country || '');
    
    // 🔑 يجب أن يكون المستخدم قد سجل دخوله قبل الوصول لهذه الصفحة
    const { userInfo } = useSelector((state) => state.auth);

    if (!userInfo) {
        navigate('/login');
    }

    const submitHandler = (e) => {
        e.preventDefault();
        dispatch(saveShippingAddress({ address, city, postalCode, country }));
        navigate('/payment');
    };

    return (
        <FormContainer>
            {/* عرض خطوات الدفع (Step 1 of 4) */}
            <CheckoutSteps step1 step2 /> 
            
            <h1>الشحن</h1>
            <Form onSubmit={submitHandler}>
                
                <Form.Group controlId='address' className='my-2'>
                    <Form.Label>العنوان</Form.Label>
                    <Form.Control
                        type='text'
                        placeholder='أدخل العنوان'
                        value={address}
                        required
                        onChange={(e) => setAddress(e.target.value)}
                    ></Form.Control>
                </Form.Group>

                <Form.Group controlId='city' className='my-2'>
                    <Form.Label>المدينة</Form.Label>
                    <Form.Control
                        type='text'
                        placeholder='أدخل المدينة'
                        value={city}
                        required
                        onChange={(e) => setCity(e.target.value)}
                    ></Form.Control>
                </Form.Group>

                <Form.Group controlId='postalCode' className='my-2'>
                    <Form.Label>الرمز البريدي</Form.Label>
                    <Form.Control
                        type='text'
                        placeholder='أدخل الرمز البريدي'
                        value={postalCode}
                        required
                        onChange={(e) => setPostalCode(e.target.value)}
                    ></Form.Control>
                </Form.Group>

                <Form.Group controlId='country' className='my-2'>
                    <Form.Label>الدولة</Form.Label>
                    <Form.Control
                        as='select' // استخدام قائمة منسدلة للدول
                        value={country}
                        required
                        onChange={(e) => setCountry(e.target.value)}
                    >
                        <option value="">-- اختر الدولة --</option>
                        <option value="السعودية">المملكة العربية السعودية</option>
                        <option value="الإمارات">الإمارات العربية المتحدة</option>
                        <option value="مصر">مصر</option>
                        <option value="الأردن">الأردن</option>
                        {/* أضف دولاً أخرى حسب الحاجة */}
                    </Form.Control>
                </Form.Group>
                
                <Button type='submit' variant='primary' className='my-3'>
                    متابعة إلى الدفع
                </Button>
            </Form>
        </FormContainer>
    );
};

export default ShippingScreen;
