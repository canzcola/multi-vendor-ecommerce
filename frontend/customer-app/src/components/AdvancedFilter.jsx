import React, { useState, useEffect } from 'react';
import { Form, Button, Row, Col } from 'react-bootstrap';
import { useNavigate, useLocation } from 'react-router-dom';
import { useGetUniqueBrandsQuery } from '../slices/productsApiSlice';

// دالة مساعدة لجلب معايير Query String من الـ URL
const useQuery = () => {
    return new URLSearchParams(useLocation().search);
};

const AdvancedFilter = () => {
    const navigate = useNavigate();
    const query = useQuery();

    // 🔑 جلب القيم الحالية للفلاتر من الـ URL لتعبئة الحقول
    const initialMinPrice = query.get('minPrice') || '';
    const initialMaxPrice = query.get('maxPrice') || '';
    const initialRating = query.get('rating') || '';
    const initialBrand = query.get('brand') || '';
    const currentKeyword = query.get('keyword'); // يمكن أن يأتي من شريط البحث

    // حالة المكون المحلي لحفظ قيم الفلاتر
    const [minPrice, setMinPrice] = useState(initialMinPrice);
    const [maxPrice, setMaxPrice] = useState(initialMaxPrice);
    const [rating, setRating] = useState(initialRating);
    const [brand, setBrand] = useState(initialBrand);
    
    // جلب العلامات التجارية المتاحة
    const { data: brands = [], isLoading: loadingBrands } = useGetUniqueBrandsQuery();

    // 💡 تحديث حالة المكون إذا تغيرت قيم الـ Query String خارج المكون (مثل إلغاء الفلاتر)
    useEffect(() => {
        setMinPrice(initialMinPrice);
        setMaxPrice(initialMaxPrice);
        setRating(initialRating);
        setBrand(initialBrand);
    }, [initialMinPrice, initialMaxPrice, initialRating, initialBrand]);


    const submitHandler = (e) => {
        e.preventDefault();
        
        let queryParams = [];
        
        // الحفاظ على الكلمة المفتاحية في الاستعلام
        if (currentKeyword) {
            queryParams.push(`keyword=${currentKeyword}`);
        }

        // إضافة فلاتر السعر
        if (minPrice) {
            queryParams.push(`minPrice=${minPrice}`);
        }
        if (maxPrice) {
            queryParams.push(`maxPrice=${maxPrice}`);
        }
        
        // إضافة فلتر التقييم
        if (rating) {
            queryParams.push(`rating=${rating}`);
        }
        
        // إضافة فلتر التاجر
        if (brand) {
            queryParams.push(`brand=${brand}`);
        }
        
        // التوجيه إلى الصفحة الرئيسية مع جميع معايير الفلترة كسلسلة استعلام (Query String)
        const queryString = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
        navigate(`/${queryString}`);
    };
    
    // مصفوفة لخيارات التقييم البصرية
    const ratingOptions = [
        { value: '4', label: '⭐ ⭐ ⭐ ⭐ و أكثر' },
        { value: '3', label: '⭐ ⭐ ⭐ و أكثر' },
        { value: '2', label: '⭐ ⭐ و أكثر' },
        { value: '1', label: '⭐ و أكثر' },
    ];

    return (
        <div className='p-3 bg-white border rounded shadow-sm'>
            <h5 className='mb-3 text-primary'>تضييق نتائج البحث</h5>
            <Form onSubmit={submitHandler}>
                
                {/* 1. فلتر التقييم (الأكثر أهمية) */}
                <div className='mb-3 border-bottom pb-3'>
                    <Form.Label className='fw-bold'>التقييم (حد أدنى):</Form.Label>
                    <Form.Group controlId='rating'>
                        {ratingOptions.map((option) => (
                            <Form.Check
                                key={option.value}
                                type='radio'
                                id={`rating-${option.value}`}
                                name='ratingGroup'
                                label={option.label}
                                value={option.value}
                                checked={rating === option.value}
                                onChange={(e) => setRating(e.target.value)}
                            />
                        ))}
                         <Form.Check
                            type='radio'
                            id='rating-none'
                            name='ratingGroup'
                            label='أي تقييم'
                            value=''
                            checked={rating === ''}
                            onChange={() => setRating('')}
                        />
                    </Form.Group>
                </div>

                {/* 2. فلتر التاجر/البراند */}
                <div className='mb-3 border-bottom pb-3'>
                    <Form.Label className='fw-bold'>التاجر/البراند:</Form.Label>
                    <Form.Group controlId='brand'>
                        {loadingBrands ? (
                             <div>جاري التحميل...</div>
                        ) : (
                            <Form.Control
                                as='select'
                                value={brand}
                                onChange={(e) => setBrand(e.target.value)}
                                size='sm'
                            >
                                <option value=''>جميع البراندات</option>
                                {brands.map((b) => (
                                    <option key={b} value={b}>{b}</option>
                                ))}
                            </Form.Control>
                        )}
                    </Form.Group>
                </div>

                {/* 3. فلتر السعر (الحد الأدنى والأقصى) */}
                <div className='mb-3'>
                    <Form.Label className='fw-bold'>نطاق السعر ($):</Form.Label>
                    <Row className='g-2'>
                        <Col xs={6}>
                            <Form.Control
                                type='number'
                                placeholder='أدنى سعر'
                                value={minPrice}
                                onChange={(e) => setMinPrice(e.target.value)}
                                size='sm'
                            />
                        </Col>
                        <Col xs={6}>
                            <Form.Control
                                type='number'
                                placeholder='أقصى سعر'
                                value={maxPrice}
                                onChange={(e) => setMaxPrice(e.target.value)}
                                size='sm'
                            />
                        </Col>
                    </Row>
                </div>

                {/* 4. زر التطبيق */}
                <Button type='submit' variant='primary' className='w-100 mt-2'>
                    تطبيق الفلاتر
                </Button>
            </Form>
        </div>
    );
};

export default AdvancedFilter;
