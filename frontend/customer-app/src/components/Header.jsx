// frontend/src/components/Header.jsx

import React from 'react';
import { Navbar, Nav, Container, NavDropdown } from 'react-bootstrap';
import { FaShoppingCart, FaUser, FaGlobe, FaMapMarkerAlt } from 'react-icons/fa';
import { LinkContainer } from 'react-router-bootstrap';
import { useSelector, useDispatch } from 'react-redux';
import { useLogoutMutation } from '../slices/usersApiSlice';
import { logout } from '../slices/authSlice';
import SearchBox from './SearchBox'; // يجب أن يكون SearchBox موجوداً

// 🔑 استيراد إعدادات اللغة والدولة
import { setLanguage, setCountry } from '../slices/appSettingsSlice'; 

const Header = () => {
    const { userInfo } = useSelector((state) => state.auth);
    const { language, country } = useSelector((state) => state.appSettings); // 🔑 جلب الحالة الحالية
    const dispatch = useDispatch();
    const [logoutApiCall] = useLogoutMutation();

    const logoutHandler = async () => {
        // ... (منطق تسجيل الخروج)
    };

    return (
        <header>
            <Navbar bg='dark' variant='dark' expand='lg' collapseOnSelect>
                <Container>
                    {/* ... (شعار الموقع) ... */}
                    <LinkContainer to='/'>
                        <Navbar.Brand>اسم متجرك</Navbar.Brand>
                    </LinkContainer>
                    <Navbar.Toggle aria-controls='basic-navbar-nav' />
                    <Navbar.Collapse id='basic-navbar-nav'>
                        {/* 🔑 إزالة شريط البحث من هنا إذا كان سيتم وضعه في شريط الأقسام */}
                        {/* <SearchBox /> */}
                        
                        <Nav className='ms-auto'>
                            
                            {/* 🔑 1. قائمة الدول (Country Dropdown) 🔑 */}
                            <NavDropdown 
                                title={<><FaMapMarkerAlt /> {country === 'EG' ? 'مصر' : country === 'SA' ? 'السعودية' : 'الإمارات'}</>} 
                                id='country-dropdown' 
                                className='mx-2'
                            >
                                <NavDropdown.Item onClick={() => dispatch(setCountry('EG'))}>
                                    🇪🇬 مصر (EG)
                                </NavDropdown.Item>
                                <NavDropdown.Item onClick={() => dispatch(setCountry('SA'))}>
                                    🇸🇦 السعودية (SA)
                                </NavDropdown.Item>
                                <NavDropdown.Item onClick={() => dispatch(setCountry('AE'))}>
                                    🇦🇪 الإمارات (AE)
                                </NavDropdown.Item>
                            </NavDropdown>

                            {/* 🔑 2. قائمة اللغات (Language Dropdown) 🔑 */}
                            <NavDropdown 
                                title={<><FaGlobe /> {language === 'ar' ? 'العربية' : 'English'}</>} 
                                id='language-dropdown' 
                                className='mx-2'
                            >
                                <NavDropdown.Item onClick={() => dispatch(setLanguage('ar'))}>
                                    العربية (AR)
                                </NavDropdown.Item>
                                <NavDropdown.Item onClick={() => dispatch(setLanguage('en'))}>
                                    English (EN)
                                </NavDropdown.Item>
                            </NavDropdown>
                            
                            {/* ... (باقي الروابط: السلة، المستخدم) ... */}
                            {/* رابط السلة */}
                            <LinkContainer to='/cart'>
                                <Nav.Link><FaShoppingCart /> السلة</Nav.Link>
                            </LinkContainer>
                            {/* رابط المستخدم/البروفايل */}
                            {userInfo ? (
                                <NavDropdown title={userInfo.name} id='username'>
                                    {/* ... (روابط البروفايل والخروج) ... */}
                                </NavDropdown>
                            ) : (
                                <LinkContainer to='/login'>
                                    <Nav.Link><FaUser /> تسجيل الدخول</Nav.Link>
                                </LinkContainer>
                            )}
                            {/* ... (روابط المدير إذا وجدت) ... */}
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        </header>
    );
};

export default Header;
