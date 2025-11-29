// frontend/customer-app/src/pages/ProfilePage.js

import React, { useEffect, useState } from 'react';
import api from '../api'; // ⬅️ استيراد المثيل المخصص

const ProfilePage = () => {
    const [profileData, setProfileData] = useState(null);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                // هذا الطلب الآن يرسل التوكن تلقائيًا في Header
                const { data } = await api.get('/users/profile'); 
                setProfileData(data);
            } catch (error) {
                console.error("Authentication failed or server error:", error);
                // هنا يجب التعامل مع الأخطاء (مثل 401 Unauthorized) لإعادة التوجيه إلى تسجيل الدخول
            }
        };
        fetchProfile();
    }, []);

    // ... باقي المكون ...
    return (
        <div>
            <h1>صفحة الملف الشخصي</h1>
            {profileData ? <p>الاسم: {profileData.firstName}</p> : <p>جاري التحميل...</p>}
        </div>
    );
};
export default ProfilePage;
