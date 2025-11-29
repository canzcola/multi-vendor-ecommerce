// src/screens/LoginScreen.jsx

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

// يجب إضافة هذه Mutation إلى apiSlice.js في كل تطبيق
// مثال: import { useLoginMutation } from '../slices/usersApiSlice'; 
import { setCredentials } from '../slices/authSlice'; 

const LoginScreen = ({ redirectPath = '/' }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  // // يجب استبدال هذا بـ useLoginMutation الفعلي
  // const [login, { isLoading }] = useLoginMutation(); 

  const { userInfo } = useSelector((state) => state.auth);

  // إذا كان المستخدم مسجلاً بالفعل، قم بتوجيهه
  useEffect(() => {
    if (userInfo) {
      navigate(redirectPath);
    }
  }, [navigate, userInfo, redirectPath]);

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      // 🛑 هذه خطوة محاكاة، يجب استبدالها بخطاف الـ Mutation الفعلي
      // const res = await login({ email, password }).unwrap(); 
      
      // محاكاة لبيانات الاستجابة من الخادم (يجب أن تتضمن التوكن والدور)
      const res = { _id: '123', name: 'User', email, token: 'xyz123', role: 'user' }; 
      
      dispatch(setCredentials({ ...res }));
      navigate(redirectPath);
    } catch (err) {
      alert(`فشل تسجيل الدخول: ${err.data?.message || err.error}`);
    }
  };

  return (
    <form onSubmit={submitHandler}>
      <h1>تسجيل الدخول</h1>
      {/* {isLoading && <p>...جار تسجيل الدخول</p>} */}
      <label>البريد الإلكتروني:</label>
      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <label>كلمة المرور:</label>
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
      <button type="submit">تسجيل الدخول</button>
    </form>
  );
};

export default LoginScreen;
