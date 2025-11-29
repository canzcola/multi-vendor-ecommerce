// src/screens/VendorProfileScreen.jsx
import React, { useState } from 'react';
import { Form, Button, Row, Col } from 'react-bootstrap';
import Message from '../components/Message';
import Loader from '../components/Loader';

const VendorProfileScreen = () => {
  // افترض أنك ستجلب بيانات البائع وتحديثها عبر Redux/RTK Query لاحقاً
  const [name, setName] = useState('اسم البائع');
  const [email, setEmail] = useState('vendor@example.com');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const submitHandler = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert('كلمتا المرور غير متطابقتين');
    } else {
      // منطق تحديث الملف الشخصي هنا
      alert('تم تحديث الملف الشخصي (محاكاة)');
    }
  };

  return (
    <Row>
      <Col md={3}>
        <h2>الملف الشخصي</h2>
        <Form onSubmit={submitHandler}>
          <Form.Group className='my-3' controlId='name'>
            <Form.Label>الاسم</Form.Label>
            <Form.Control
              type='text'
              placeholder='أدخل الاسم'
              value={name}
              onChange={(e) => setName(e.target.value)}
            ></Form.Control>
          </Form.Group>

          <Form.Group className='my-3' controlId='email'>
            <Form.Label>البريد الإلكتروني</Form.Label>
            <Form.Control
              type='email'
              placeholder='أدخل البريد الإلكتروني'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled // لا يمكن للبائع تغيير الإيميل بسهولة
            ></Form.Control>
          </Form.Group>

          <Form.Group className='my-3' controlId='password'>
            <Form.Label>كلمة المرور الجديدة</Form.Label>
            <Form.Control
              type='password'
              placeholder='أدخل كلمة المرور'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            ></Form.Control>
          </Form.Group>

          <Form.Group className='my-3' controlId='confirmPassword'>
            <Form.Label>تأكيد كلمة المرور</Form.Label>
            <Form.Control
              type='password'
              placeholder='تأكيد كلمة المرور'
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            ></Form.Control>
          </Form.Group>

          <Button type='submit' variant='primary' className='mt-3'>
            تحديث
          </Button>
        </Form>
      </Col>
      <Col md={9}>
        <h2>سجل المدفوعات/الأرباح</h2>
        {/* يمكنك عرض جدول سجل مدفوعات البائع هنا */}
        <Message variant='info'>سيتم عرض سجل سحب الأرباح هنا.</Message>
      </Col>
    </Row>
  );
};

export default VendorProfileScreen;
