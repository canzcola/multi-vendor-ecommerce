// src/screens/RegisterScreen.jsx

import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Form, Button, Row, Col } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import FormContainer from '../components/FormContainer';
import Loader from '../components/Loader';
import { useRegisterMutation } from '../slices/usersApiSlice'; // 🔑 استيراد mutation التسجيل
import { setCredentials } from '../slices/userSlice';
import { toast } from 'react-toastify';

const RegisterScreen = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { userInfo } = useSelector((state) => state.auth);

  // 🔑 استخدام mutation لتسجيل مستخدم جديد
  const [register, { isLoading }] = useRegisterMutation(); 

  // جلب عنوان إعادة التوجيه
  const { search } = useLocation();
  const sp = new URLSearchParams(search);
  const redirect = sp.get('redirect') || '/';

  // التوجيه إذا كان المستخدم مسجلاً بالفعل
  useEffect(() => {
    if (userInfo) {
      navigate(redirect);
    }
  }, [navigate, redirect, userInfo]);

  const submitHandler = async (e) => {
    e.preventDefault();

    // 1. التحقق من تطابق كلمات المرور
    if (password !== confirmPassword) {
      toast.error('كلمات المرور غير متطابقة');
      return;
    }

    try {
      // 2. استدعاء API التسجيل
      const res = await register({ name, email, password }).unwrap();
      
      // 3. حفظ بيانات المستخدم الجديد في Redux (تسجيل الدخول تلقائيًا)
      dispatch(setCredentials({ ...res }));
      
      // 4. التوجيه
      navigate(redirect);
      
    } catch (err) {
      toast.error(err?.data?.message || err.error);
    }
  };

  return (
    <FormContainer>
      <h1>تسجيل مستخدم جديد</h1>

      <Form onSubmit={submitHandler}>
        {/* حقل الاسم */}
        <Form.Group className='my-2' controlId='name'>
          <Form.Label>الاسم</Form.Label>
          <Form.Control
            type='text'
            placeholder='أدخل الاسم'
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          ></Form.Control>
        </Form.Group>

        {/* حقل البريد الإلكتروني */}
        <Form.Group className='my-2' controlId='email'>
          <Form.Label>البريد الإلكتروني</Form.Label>
          <Form.Control
            type='email'
            placeholder='أدخل البريد الإلكتروني'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          ></Form.Control>
        </Form.Group>

        {/* حقل كلمة المرور */}
        <Form.Group className='my-2' controlId='password'>
          <Form.Label>كلمة المرور</Form.Label>
          <Form.Control
            type='password'
            placeholder='أدخل كلمة المرور'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          ></Form.Control>
        </Form.Group>

        {/* حقل تأكيد كلمة المرور */}
        <Form.Group className='my-2' controlId='confirmPassword'>
          <Form.Label>تأكيد كلمة المرور</Form.Label>
          <Form.Control
            type='password'
            placeholder='تأكيد كلمة المرور'
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          ></Form.Control>
        </Form.Group>

        <Button disabled={isLoading} type='submit' variant='primary'>
          تسجيل
        </Button>

        {isLoading && <Loader />}
      </Form>

      <Row className='py-3'>
        <Col>
          هل لديك حساب بالفعل؟{' '}
          <Link to={redirect ? `/login?redirect=${redirect}` : '/login'}>
            تسجيل الدخول
          </Link>
        </Col>
      </Row>
    </FormContainer>
  );
};

export default RegisterScreen;
