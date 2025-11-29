import React, { useState, useEffect } from 'react';
import { Form, Button, Col } from 'react-bootstrap';
import FormContainer from '../components/FormContainer';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import CheckoutSteps from '../components/CheckoutSteps';
import { savePaymentMethod } from '../slices/cartSlice';

const PaymentScreen = () => {
    const navigate = useNavigate();
    const cart = useSelector((state) => state.cart);
    const { shippingAddress } = cart;

    // 🔑 التحقق من وجود العنوان قبل السماح بالدفع
    useEffect(() => {
        if (!shippingAddress) {
            navigate('/shipping');
        }
    }, [shippingAddress, navigate]);

    const [paymentMethod, setPaymentMethod] = useState('PayPal');

    const dispatch = useDispatch();

    const submitHandler = (e) => {
        e.preventDefault();
        dispatch(savePaymentMethod(paymentMethod));
        navigate('/placeorder');
    };

    return (
        <FormContainer>
            {/* عرض خطوات الدفع (Step 2 of 4) */}
            <CheckoutSteps step1 step2 step3 /> 

            <h1>طريقة الدفع</h1>
            <Form onSubmit={submitHandler}>
                <Form.Group>
                    <Form.Label as='legend'>اختر طريقة</Form.Label>
                    <Col>
                        {/* خيار PayPal / بطاقة الائتمان */}
                        <Form.Check
                            type='radio'
                            className='my-2'
                            label='PayPal أو بطاقة ائتمانية'
                            id='PayPal'
                            name='paymentMethod'
                            value='PayPal'
                            checked={paymentMethod === 'PayPal'}
                            onChange={(e) => setPaymentMethod(e.target.value)}
                        ></Form.Check>

                        {/* خيار الدفع عند الاستلام */}
                        <Form.Check
                            type='radio'
                            className='my-2'
                            label='الدفع عند الاستلام (Cash On Delivery)'
                            id='COD'
                            name='paymentMethod'
                            value='COD'
                            checked={paymentMethod === 'COD'}
                            onChange={(e) => setPaymentMethod(e.target.value)}
                        ></Form.Check>
                    </Col>
                </Form.Group>
                
                <Button type='submit' variant='primary' className='my-3'>
                    متابعة
                </Button>
            </Form>
        </FormContainer>
    );
};

export default PaymentScreen;
