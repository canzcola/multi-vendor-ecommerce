// frontend/src/components/CategoryBar.jsx

import React from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import SearchBox from './SearchBox'; 
import { FaBars } from 'react-icons/fa'; // أيقونة القائمة

// 💡 قائمة الأقسام (يمكن استبدالها ببيانات تجلبها من API)
const categories = [
    { name: 'إلكترونيات 📱', link: '/search?category=electronics' },
    { name: 'ملابس رجالية 👔', link: '/search?category=men' },
    { name: 'أزياء نسائية 👗', link: '/search?category=women' },
    { name: 'مستلزمات منزلية 🛋️', link: '/search?category=home' },
    { name: 'إكسسوارات 💍', link: '/search?category=accessories' },
    { name: 'شاهد الكل', link: '/search' },
];

const CategoryBar = () => {
    return (
        <Navbar bg='light' variant='light' expand='lg' className='py-2 shadow-sm border-top'>
            <Container>
                
                {/* 🔑 1. شريط البحث (يحتل مساحة بارزة) */}
                <div className='d-flex flex-grow-1 me-4'>
                    <SearchBox />
                </div>

                {/* 🔑 2. زر القائمة المنسدلة للأقسام */}
                <Navbar.Toggle aria-controls='category-nav' className='border-0'>
                    <FaBars className='me-1' /> الأقسام
                </Navbar.Toggle>

              
                <Navbar.Collapse id='category-nav'>
                    <Nav className='mx-auto'>
                        
                        {categories.map((cat, index) => (
                 <Nav.Link as={Link} to={cat.link} key={index} className='fw-bold text-dark mx-2 px-0'>
            {cat.name}
        </Nav.Link>
                        ))}

                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default CategoryBar;
