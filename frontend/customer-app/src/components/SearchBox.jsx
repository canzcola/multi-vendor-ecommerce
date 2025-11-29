// src/components/SearchBox.jsx

import React, { useState } from 'react';
import { Form, Button, InputGroup } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import { useGetUniqueBrandsQuery } from '../slices/productsApiSlice'; // 🔑 جلب العلامات التجارية

const SearchBox = () => {
    const navigate = useNavigate();
    const { keyword: urlKeyword } = useParams();
    
    const [keyword, setKeyword] = useState(urlKeyword || '');
    // 🔑 حالة لاختيار الفئة/البراند في شريط البحث
    const [selectedBrand, setSelectedBrand] = useState(''); 
    
    // جلب العلامات التجارية المتاحة
    const { data: brands = [] } = useGetUniqueBrandsQuery();

    const submitHandler = (e) => {
        e.preventDefault();
        
        // بناء سلسلة الاستعلام
        let queryString = [];
        
        // 1. إضافة الكلمة المفتاحية (دائماً في المسار)
        const searchPath = keyword.trim() ? `/search/${keyword.trim()}` : '/';

        // 2. إضافة البراند كـ Query String إذا تم اختياره
        if (selectedBrand) {
            queryString.push(`brand=${selectedBrand}`);
        }
        
        // التوجيه
        const finalPath = queryString.length > 0 
            ? `${searchPath}?${queryString.join('&')}` 
            : searchPath;
            
        navigate(finalPath);
        // setKeyword(''); // لا نفرغها للحفاظ على القيمة في الحقل بعد البحث
    };

    return (
        <Form onSubmit={submitHandler} className='d-flex'>
            <InputGroup>
                
                {/* 🔑 قائمة منسدلة للفئات/البراندات - مثل أمازون على اليسار */}
                <Form.Select 
                    style={{ width: '100px' }} 
                    value={selectedBrand} 
                    onChange={(e) => setSelectedBrand(e.target.value)}
                    className='d-none d-lg-block' // تظهر فقط على الشاشات الكبيرة
                >
                    <option value=''>جميع البراندات</option>
                    {brands.map((b) => (
                        <option key={b} value={b}>{b}</option>
                    ))}
                </Form.Select>
                
                {/* حقل البحث */}
                <Form.Control
                    type='text'
                    name='q'
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    placeholder='ابحث عن المنتجات هنا...'
                    aria-label="Search"
                />
                
                {/* زر البحث */}
                <Button type='submit' variant='outline-primary' className='p-2'>
                    <i className='fas fa-search'></i>
                </Button>
            </InputGroup>
        </Form>
    );
};

export default SearchBox;
