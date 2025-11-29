// frontend/src/pages/LoginScreen.js
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Form, Button, Row, Col } from 'react-bootstrap'; 
// قد تحتاج لـ LoadingSpinner و Message حسب إعداد مشروعك
// import Message from '../components/Message';
// import Loader from '../components/Loader';
import { useLoginMutation } from '../slices/usersApiSlice'; // استخدم Redux Toolkit Query (RTK Query)
import { setCredentials } from '../slices/authSlice'; 

// نقطة نهاية (Endpoint) لواجهة المستخدم
// إذا كنت تستخدم Proxy في package.json، ستكون فارغة، وإلا يجب أن تحدد البورت (مثل :5000)
// نفترض استخدام Proxy هنا
const LOGIN_URL = '/api/v1/users/login'; 

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const navigate = useNavigate();
  const dispatch = useDispatch();

  // استخدام RTK Query للتعامل مع طلب الـ API
  // [login, { isLoading }] هي الدالة التي تنفذ الطلب، وحالة التحميل
  const [login, { isLoading }] = useLoginMutation();

  const { userInfo } = useSelector((state) => state.auth);

  useEffect(() => {
    // إذا كان المستخدم مسجلاً دخوله بالفعل، انقل إلى الصفحة الرئيسية
    if (userInfo) {
      navigate('/');
    }
  }, [navigate, userInfo]);

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      // 1. تنفيذ طلب تسجيل الدخول (يستخدم Axios داخليًا)
      const res = await login({ email, password }).unwrap(); 
      
      // 2. تخزين بيانات المستخدم (مثل التوكن) في حالة Redux و Local Storage
      dispatch(setCredentials({ ...res }));
      
      // 3. التوجيه إلى الصفحة الرئيسية
      navigate('/');
      
    } catch (err) {
      // التعامل مع أخطاء الشبكة أو الـ API
      const errorMessage = err?.data?.message || err.error;
      console.error('Login Error:', errorMessage);
      // يمكنك هنا عرض رسالة خطأ للمستخدم (باستخدام Message component)
      // setError(errorMessage);
    }
  };

  return (
    <div className='container my-5'>
      <h1>تسجيل الدخول</h1>

      <Form onSubmit={submitHandler}>
        {/* حقل البريد الإلكتروني */}
        <Form.Group className='my-3' controlId='email'>
          <Form.Label>البريد الإلكتروني</Form.Label>
          <Form.Control
            type='email'
            placeholder='أدخل البريد الإلكتروني'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          ></Form.Control>
        </Form.Group>

        {/* حقل كلمة المرور */}
        <Form.Group className='my-3' controlId='password'>
          <Form.Label>كلمة المرور</Form.Label>
          <Form.Control
            type='password'
            placeholder='أدخل كلمة المرور'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          ></Form.Control>
        </Form.Group>

        <Button disabled={isLoading} type='submit' variant='primary'>
          {isLoading ? 'جاري التحميل...' : 'تسجيل الدخول'}
        </Button>

        {/* عرض مؤشر التحميل في حالة وجود طلب نشط */}
        {/* {isLoading && <Loader />} */}
      </Form>

      <Row className='py-3'>
        <Col>
          مستخدم جديد؟{' '}
          <Link to={'/register'}>
            سجل الآن
          </Link>
        </Col>
      </Row>
    </div>
  );
};

export default LoginScreen;
