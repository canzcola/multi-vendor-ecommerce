// frontend/src/screens/HomeScreen.jsx

import React from 'react';
import { useLocation } from 'react-router-dom'; 
import { Container } from 'react-bootstrap';

// 🔑 المكونات العامة المستخدمة
import Message from '../components/Message'; // على الرغم من عدم استخدامها حاليًا، نتركها احتياطًا

// 🔑 مكونات الصفحة الرئيسية (التي تعتمد على الجلب الخاص)
import SliderComponent from '../components/SliderComponent'; 
import PromotionBanner from '../components/PromotionBanner'; 
import CategoryList from '../components/CategoryList'; 
import FeaturedProducts from '../components/FeaturedProducts'; 
import LatestProducts from '../components/LatestProducts'; 
import BestsellerProducts from '../components/BestsellerProducts'; 
import TopVendors from '../components/TopVendors'; 
import BrowsingHistory from '../components/BrowsingHistory'; // سجل التصفح


// 💡 دالة مساعدة للتحقق مما إذا كان هناك بحث أو فلتر مطبق (لإخفاء محتوى الصفحة الرئيسية)
const useQuery = () => {
    return new URLSearchParams(useLocation().search);
};

const HomeScreen = () => {
    const query = useQuery();
    
    // 1. التحقق من وجود أي معيار بحث أو فلترة في الـ URL
    const isFiltered = query.get('keyword') || 
                       query.get('minPrice') || 
                       query.get('maxPrice') || 
                       query.get('rating') || 
                       query.get('brand');

    return (
        <Container>
            
            {/* 🔑 رسالة تنبيه إذا كان هناك بحث مطبق (يتم توجيه المستخدم لصفحة النتائج) */}
            {isFiltered ? (
                <Message variant='info'>
                    يتم عرض نتائج البحث والفلاتر في <a href='/search'>صفحة المنتجات</a>.
                </Message>
            ) : (
                // 🔑 عرض محتوى الصفحة الرئيسية فقط في حال عدم وجود فلتر مطبق
                <>
                    {/* 1. السلايد شو */}
                    <SliderComponent />
                    
                    {/* 2. العروض والخصومات */}
                    <PromotionBanner />
                    
                    {/* 3. أقسام الموقع */}
                    <div className='my-5'>
                        <CategoryList /> 
                    </div>
                    
                    {/* 4. المنتجات المميزة */}
                    <FeaturedProducts /> 
                    
                    <hr className='my-5' />

                    {/* 5. أحدث المنتجات */}
                    <LatestProducts />

                    {/* 6. المنتجات الأكثر مبيعاً */}
                    <BestsellerProducts />
                    
                    <hr className='my-5' />

                    {/* 7. التجار الأكثر مبيعاً */}
                    <TopVendors />

                    <hr className='my-5' />
                    
                    {/* 8. سجل التصفح (يظهر فقط للمستخدمين المسجلين الذين تصفحوا منتجات) */}
                    <BrowsingHistory />
                </>
            )}
            
        </Container>
    );
};

export default HomeScreen;
