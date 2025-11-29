// ملف config/axios.js

import axios from 'axios';

// إنشاء مثيل مخصص
const api = axios.create({
  baseURL: 'http://localhost:5000/api/v1',
});

// إضافة Interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('userToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
