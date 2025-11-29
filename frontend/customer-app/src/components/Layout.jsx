import React from 'react';
import { Container } from 'react-bootstrap';
import Header from './Header'; 
import Footer from './Footer';

/**
 * مكون التخطيط (Layout) الأساسي.
 * يوفر هيكل الصفحة (الرأس، المحتوى الرئيسي، والتذييل)
 * ويستخدم لتغليف جميع المسارات.
 * * @param {object} props - يتوقع خاصية 'children'
 */
const Layout = ({ children }) => {
    return (
        <>
            {/* 🛑 يجب التأكد من عدم وجود تكرار هنا إذا كان هذا المكون مستخدماً! */}
            <Header /> 

            <main className='py-3'>
                <Container>
                    {/* 🔑 المحتوى المتغير (شاشات Route) */}
                    {children} 
                </Container>
            </main>

            <Footer />
        </>
    );
    // ملاحظة: إذا كنت تستخدم هذا المكون، يجب أن يتم حذف <Header /> و <Footer />
    // من ملف App.js الأصلي.
};

export default Layout;
