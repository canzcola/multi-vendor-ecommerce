import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Form, Button } from 'react-bootstrap';
import Message from '../../components/Message';
import Loader from '../../components/Loader';
import FormContainer from '../../components/FormContainer';
import { toast } from 'react-toastify';

// 🔑 افتراض توفير هذه الـ Hooks في ملف productsApiSlice.js
import {
    useGetProductDetailsQuery,
    useUpdateProductMutation,
    useUploadProductImageMutation, // لرفع الصور
} from '../../slices/productsApiSlice';

const ProductEditScreen = () => {
    const { id: productId } = useParams();

    const [name, setName] = useState('');
    const [price, setPrice] = useState(0);
    const [image, setImage] = useState('');
    const [brand, setBrand] = useState('');
    const [category, setCategory] = useState('');
    const [countInStock, setCountInStock] = useState(0);
    const [description, setDescription] = useState('');

    const navigate = useNavigate();

    // 1. جلب تفاصيل المنتج الحالي
    const { 
        data: product, 
        isLoading, 
        error, 
        refetch 
    } = useGetProductDetailsQuery(productId);

    // 2. دوال التعديل ورفع الصور
    const [updateProduct, { isLoading: loadingUpdate }] = useUpdateProductMutation();
    const [uploadProductImage, { isLoading: loadingUpload }] = useUploadProductImageMutation();

    // تعبئة حقول النموذج ببيانات المنتج عند التحميل
    useEffect(() => {
        if (product) {
            setName(product.name);
            setPrice(product.price);
            setImage(product.image);
            setBrand(product.brand);
            setCategory(product.category);
            setCountInStock(product.countInStock);
            setDescription(product.description);
        }
    }, [product]);

    // 🔑 دالة تحديث المنتج
    const submitHandler = async (e) => {
        e.preventDefault();
        try {
            await updateProduct({
                productId,
                name,
                price,
                image,
                brand,
                category,
                countInStock,
                description,
            }).unwrap();
            toast.success('تم تحديث المنتج بنجاح');
            refetch(); // إعادة جلب البيانات
            navigate('/admin/productlist');
        } catch (err) {
            toast.error(err?.data?.message || err.error);
        }
    };

    // 🔑 دالة تحميل الصورة
    const uploadFileHandler = async (e) => {
        const file = e.target.files[0];
        if (file) {
             const formData = new FormData();
             formData.append('image', file);
             
             try {
                // يتم استدعاء الـ Mutation لرفع الصورة إلى الخادم
                const res = await uploadProductImage(formData).unwrap();
                toast.success(res.message);
                setImage(res.image); // تحديث رابط الصورة في حالة المكون
             } catch (err) {
                toast.error(err?.data?.message || err.error);
             }
        }
    };

    return (
        <>
            <Link to='/admin/productlist' className='btn btn-light my-3'>
                العودة لقائمة المنتجات
            </Link>
            <FormContainer>
                <h1>تعديل المنتج</h1>
                {loadingUpdate && <Loader />}

                {isLoading ? (
                    <Loader />
                ) : error ? (
                    <Message variant='danger'>{error?.data?.message || error.error}</Message>
                ) : (
                    <Form onSubmit={submitHandler}>
                        {/* 1. حقل الاسم */}
                        <Form.Group controlId='name' className='my-2'>
                            <Form.Label>الاسم</Form.Label>
                            <Form.Control
                                type='text'
                                placeholder='أدخل اسم المنتج'
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            ></Form.Control>
                        </Form.Group>

                        {/* 2. حقل السعر */}
                        <Form.Group controlId='price' className='my-2'>
                            <Form.Label>السعر</Form.Label>
                            <Form.Control
                                type='number'
                                placeholder='أدخل السعر'
                                value={price}
                                onChange={(e) => setPrice(Number(e.target.value))}
                            ></Form.Control>
                        </Form.Group>

                        {/* 3. حقل الصورة ورابط الرفع */}
                        <Form.Group controlId='image' className='my-2'>
                            <Form.Label>الصورة</Form.Label>
                            {/* عرض رابط الصورة الحالية */}
                            <Form.Control
                                type='text'
                                placeholder='رابط الصورة'
                                value={image}
                                onChange={(e) => setImage(e.target.value)}
                            ></Form.Control>

                            {/* زر تحميل الصورة */}
                            <Form.Control
                                type='file'
                                label='اختيار ملف'
                                onChange={uploadFileHandler}
                            ></Form.Control>
                             {loadingUpload && <Loader />}
                        </Form.Group>

                        {/* 4. حقل البراند */}
                        <Form.Group controlId='brand' className='my-2'>
                            <Form.Label>البراند/التاجر</Form.Label>
                            <Form.Control
                                type='text'
                                placeholder='أدخل البراند'
                                value={brand}
                                onChange={(e) => setBrand(e.target.value)}
                            ></Form.Control>
                        </Form.Group>

                        {/* 5. حقل الكمية المتوفرة */}
                        <Form.Group controlId='countInStock' className='my-2'>
                            <Form.Label>الكمية المتوفرة</Form.Label>
                            <Form.Control
                                type='number'
                                placeholder='أدخل الكمية المتوفرة'
                                value={countInStock}
                                onChange={(e) => setCountInStock(Number(e.target.value))}
                            ></Form.Control>
                        </Form.Group>

                        {/* 6. حقل الفئة */}
                        <Form.Group controlId='category' className='my-2'>
                            <Form.Label>الفئة</Form.Label>
                            <Form.Control
                                type='text'
                                placeholder='أدخل الفئة'
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                            ></Form.Control>
                        </Form.Group>

                        {/* 7. حقل الوصف */}
                        <Form.Group controlId='description' className='my-2'>
                            <Form.Label>الوصف</Form.Label>
                            <Form.Control
                                as='textarea'
                                rows={3}
                                placeholder='أدخل وصف المنتج'
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                            ></Form.Control>
                        </Form.Group>

                        <Button type='submit' variant='primary' className='my-2'>
                            تحديث المنتج
                        </Button>
                    </Form>
                )}
            </FormContainer>
        </>
    );
};

export default ProductEditScreen;
