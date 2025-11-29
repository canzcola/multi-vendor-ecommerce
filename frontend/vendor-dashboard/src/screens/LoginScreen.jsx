// vendor-dashboard/src/screens/LoginScreen.jsx
import React, { useState, useEffect } from 'react';
import { Form, Button, Row, Col } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import FormContainer from '../components/FormContainer';
import Loader from '../components/Loader';
import Message from '../components/Message';
import { useVendorLoginMutation } from '../slices/vendorApiSlice';
import { setVendorCredentials } from '../slices/vendorAuthSlice';

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [login, { isLoading, error }] = useVendorLoginMutation();

  const { vendorInfo } = useSelector((state) => state.auth);

  const { search } = useLocation();
  const sp = new URLSearchParams(search);
  const redirect = sp.get('redirect') || '/';

  useEffect(() => {
    // إذا كان البائع مسجلاً، ينتقل إلى لوحة التحكم
    if (vendorInfo) {
      navigate(redirect);
    }
  }, [navigate, redirect, vendorInfo]);

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await login({ email, password }).unwrap();
      
      // *** التحقق من دور البائع ***
      if (res.role === 'vendor' && res.isVendorApproved) {
        dispatch(setVendorCredentials({ ...res, isVendor: true }));
        navigate(redirect);
      } else {
        // رسالة خطأ إذا لم يكن بائعاً أو غير معتمد
        alert('غير مصرح. يجب أن تكون بائعاً معتمداً.');
      }
      
    } catch (err) {
      console.error(err?.data?.message || err.error);
    }
  };

  return (
    <FormContainer>
      <h1>تسجيل دخول البائع</h1>

      {error && <Message variant='danger'>{error?.data?.message || error.error}</Message>}

      <Form onSubmit={submitHandler}>
        <Form.Group className='my-3' controlId='email'>
          <Form.Label>البريد الإلكتروني</Form.Label>
          <Form.Control
            type='email'
            placeholder='أدخل البريد الإلكتروني'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          ></Form.Control>
        </Form.Group>

        <Form.Group className='my-3' controlId='password'>
          <Form.Label>كلمة المرور</Form.Label>
          <Form.Control
            type='password'
            placeholder='أدخل كلمة المرور'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          ></Form.Control>
        </Form.Group>

        <Button disabled={isLoading} type='submit' variant='primary' className='mt-3'>
          تسجيل الدخول
        </Button>
        {isLoading && <Loader />}
      </Form>

      <Row className='py-3'>
        <Col>
          هل أنت عميل؟{' '}
          <a href='/login'>
             تسجيل دخول العملاء
          </a>
        </Col>
      </Row>
    </FormContainer>
  );
};

export default LoginScreen;
