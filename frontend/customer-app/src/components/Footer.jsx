// frontend/src/components/Footer.jsx

import React from 'react';
import { Container, Row, Col, ListGroup } from 'react-bootstrap';
// 🔑 استيراد الأيقونات (يفترض أن react-icons مثبتة)
import { FaFacebookF, FaTwitter, FaInstagram, FaCcVisa, FaCcMastercard } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Footer = () => {
    // الحصول على السنة الحالية لحقوق النشر
    const currentYear = new Date().getFullYear(); 

    return (
        <footer className='mt-5 bg-dark text-light pt-5'>
            <Container>
                {/* ********************************************** */}
                {/* القسم العلوي: الروابط الأساسية والاتصال */}
                {/* ********************************************** */}
                <Row className='mb-4'>
                    
                    {/* 1. معلومات المتجر والاتصال */}
                    <Col md={4} className='mb-4'>
                        <h5 className='text-warning fw-bold'>🛒 اسم متجرك</h5>
                        <p>
                            وجهتك الأولى للتسوق الإلكتروني الآمن والسريع. نقدم أفضل المنتجات بأسعار تنافسية.
                        </p>
                        <p>
                            <i className='fas fa-map-marker-alt me-2'></i> 
                            شارع التسوق، مدينة التجارة، رمز بريدي 12345
                        </p>
                        <p>
                            <i className='fas fa-envelope me-2'></i> 
                            info@yourstore.com
                        </p>
                    </Col>

                    {/* 2. روابط سريعة (Quick Links) */}
                    <Col md={2} className='mb-4'>
                        <h5 className='text-warning'>روابط سريعة</h5>
                        <ListGroup variant="flush" className='bg-transparent'>
                            <ListGroup.Item className='bg-transparent border-0 p-0 mb-2'>
                                <Link to='/about' className='text-light text-decoration-none'>من نحن</Link>
                            </ListGroup.Item>
                            <ListGroup.Item className='bg-transparent border-0 p-0 mb-2'>
                                <Link to='/contact' className='text-light text-decoration-none'>اتصل بنا</Link>
                            </ListGroup.Item>
                            <ListGroup.Item className='bg-transparent border-0 p-0 mb-2'>
                                <Link to='/sitemap' className='text-light text-decoration-none'>خريطة الموقع</Link>
                            </ListGroup.Item>
                            <ListGroup.Item className='bg-transparent border-0 p-0 mb-2'>
                                <Link to='/careers' className='text-light text-decoration-none'>الوظائف</Link>
                            </ListGroup.Item>
                        </ListGroup>
                    </Col>
                    
                    {/* 3. الدعم والخدمات (Customer Service) */}
                    <Col md={3} className='mb-4'>
                        <h5 className='text-warning'>الدعم والخدمات</h5>
                        <ListGroup variant="flush" className='bg-transparent'>
                            <ListGroup.Item className='bg-transparent border-0 p-0 mb-2'>
                                <Link to='/shipping' className='text-light text-decoration-none'>الشحن والتوصيل</Link>
                            </ListGroup.Item>
                            <ListGroup.Item className='bg-transparent border-0 p-0 mb-2'>
                                <Link to='/returns' className='text-light text-decoration-none'>سياسة الإرجاع</Link>
                            </ListGroup.Item>
                            <ListGroup.Item className='bg-transparent border-0 p-0 mb-2'>
                                <Link to='/faq' className='text-light text-decoration-none'>الأسئلة الشائعة</Link>
                            </ListGroup.Item>
                            <ListGroup.Item className='bg-transparent border-0 p-0 mb-2'>
                                <Link to='/privacy' className='text-light text-decoration-none'>سياسة الخصوصية</Link>
                            </ListGroup.Item>
                        </ListGroup>
                    </Col>

                    {/* 4. تابعنا وطرق الدفع */}
                    <Col md={3} className='mb-4'>
                        <h5 className='text-warning'>تابعنا</h5>
                        <div className='d-flex mb-3'>
                            <a href='#' className='text-light me-3 fs-4'><FaFacebookF /></a>
                            <a href='#' className='text-light me-3 fs-4'><FaTwitter /></a>
                            <a href='#' className='text-light me-3 fs-4'><FaInstagram /></a>
                        </div>
                        
                        <h5 className='text-warning mt-4'>طرق الدفع</h5>
                        <div className='d-flex fs-2'>
                            <FaCcVisa className='me-2' title='Visa' />
                            <FaCcMastercard className='me-2' title='MasterCard' />
                            {/* يمكن إضافة أيقونات الدفع الأخرى (مدى، Apple Pay، إلخ) */}
                        </div>
                    </Col>
                </Row>
                
                <hr className='text-secondary' />

                {/* ********************************************** */}
                {/* القسم السفلي: حقوق النشر */}
                {/* ********************************************** */}
                <Row>
                    <Col className='text-center py-3'>
                        &copy; {currentYear} اسم متجرك. جميع الحقوق محفوظة. 
                        <span className='d-block mt-1 text-secondary'>
                            تصميم وتطوير برعاية [اسم المطور/الشركة].
                        </span>
                    </Col>
                </Row>
            </Container>
        </footer>
    );
};

export default Footer;
