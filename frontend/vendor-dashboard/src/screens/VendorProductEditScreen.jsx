// vendor-dashboard/src/screens/VendorProductEditScreen.jsx
import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { Form, Button } from 'react-bootstrap';
import Message from '../components/Message';
import Loader from '../components/Loader';
import FormContainer from '../components/FormContainer';
import { 
  useGetVendorProductDetailsQuery, 
  useUpdateVendorProductMutation,
  useUploadProductImageMutation // Hook لرفع الصور
} from '../slices/vendorApiSlice';

const VendorProductEditScreen = () => {
  const { id: productId } = useParams(); // جلب ID المنتج من المسار (إذا كان للتعديل)
  const navigate = useNavigate();

  // الحالة المحلية للمنتج
  const [name, setName] = useState('');
  const [price, setPrice] = useState(0);
  const [image, setImage] = useState('');
  const [brand, setBrand] = useState('');
  const [category, setCategory] = useState('');
  const [countInStock, setCountInStock] = useState(0);
  const [description, setDescription] = useState('');

  // جلب تفاصيل المنتج (إذا كان المنتج موجوداً)
  const { 
    data: product, 
    isLoading, 
    refetch, 
    error: detailsError 
  } = useGetVendorProductDetailsQuery(productId, { 
    skip: !productId // لا تجلب البيانات إذا لم يكن هناك ID (لعملية الإضافة)
  });

  // دوال التعديل ورفع الصورة
  const [updateProduct, { isLoading: loadingUpdate }] = useUpdateVendorProductMutation();
  const [uploadImage, { isLoading: loadingUpload }] = useUploadProductImageMutation();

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

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      // إذا كان المنتج موجوداً، قم بالتعديل
      if (productId) {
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
        
        refetch(); // إعادة جلب البيانات
        alert('تم تحديث المنتج بنجاح');
      } else {
        // إذا كان المنتج غير موجود (عملية إنشاء)، يجب أن تقوم بإنشاء المنتج أولاً
        // يمكننا تبسيط الأمر هنا واستخدام نفس الـ endpoint لـ POST إذا كان الباك إند يدعمه
        // ولكن يفضل استخدام useCreateVendorProductMutation
        alert('يرجى استخدام شاشة قائمة المنتجات لإنشاء منتج جديد');
      }
      navigate('/products');
      
    } catch (err) {
      alert(`خطأ: ${err?.data?.message || err.error}`);
    }
  };
  
  // دالة رفع الصورة
  const uploadFileHandler = async (e) => {
    const file = e.target.files[0];
    const formData = new FormData();
    formData.append('image', file);
    
    try {
      const res = await uploadImage(formData).unwrap();
      alert(res.message); // رسالة نجاح من الخادم
      setImage(res.image); // تحديث مسار الصورة في الحالة المحلية
    } catch (err) {
      alert(`خطأ في رفع الصورة: ${err?.data?.message || err.error}`);
    }
  };

  return (
    <>
      <Link to='/products' className='btn btn-light my-3'>
        العودة لقائمة المنتجات
      </Link>
      <FormContainer>
        <h1>{productId ? 'تعديل المنتج' : 'إنشاء منتج جديد'}</h1>
        
        {loadingUpdate && <Loader />} 
        {isLoading && <Loader />}

        {detailsError ? (
          <Message variant='danger'>{detailsError?.data?.message || detailsError.error}</Message>
        ) : (
          <Form onSubmit={submitHandler}>
            
            {/* حقل اسم المنتج */}
            <Form.Group controlId='name' className='my-3'>
              <Form.Label>الاسم</Form.Label>
              <Form.Control
                type='text'
                placeholder='أدخل اسم المنتج'
                value={name}
                onChange={(e) => setName(e.target.value)}
              ></Form.Control>
            </Form.Group>
            
            {/* حقل السعر */}
            <Form.Group controlId='price' className='my-3'>
              <Form.Label>السعر</Form.Label>
              <Form.Control
                type='number'
                placeholder='أدخل سعر المنتج'
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
              ></Form.Control>
            </Form.Group>
            
            {/* حقل الصورة */}
            <Form.Group controlId='image' className='my-3'>
              <Form.Label>الصورة</Form.Label>
              <Form.Control
                type='text'
                placeholder='أدخل مسار الصورة'
                value={image}
                onChange={(e) => setImage(e.target.value)}
              ></Form.Control>
              <Form.Control
                type='file'
                label='اختيار ملف'
                onChange={uploadFileHandler}
              ></Form.Control>
              {loadingUpload && <Loader />}
            </Form.Group>
            
            {/* حقل البراند والـ Count In Stock و الـ Category والوصف بنفس الطريقة */}
            
            <Form.Group controlId='brand' className='my-3'>
              <Form.Label>البراند</Form.Label>
              <Form.Control
                type='text'
                placeholder='أدخل اسم البراند'
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
              ></Form.Control>
            </Form.Group>
            
            <Form.Group controlId='countInStock' className='my-3'>
              <Form.Label>الكمية المتوفرة</Form.Label>
              <Form.Control
                type='number'
                placeholder='أدخل الكمية المتوفرة'
                value={countInStock}
                onChange={(e) => setCountInStock(Number(e.target.value))}
              ></Form.Control>
            </Form.Group>
            
            <Form.Group controlId='category' className='my-3'>
              <Form.Label>الفئة</Form.Label>
              <Form.Control
                type='text'
                placeholder='أدخل فئة المنتج'
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              ></Form.Control>
            </Form.Group>

            <Form.Group controlId='description' className='my-3'>
              <Form.Label>الوصف</Form.Label>
              <Form.Control
                as='textarea'
                rows={3}
                placeholder='أدخل وصف المنتج'
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              ></Form.Control>
            </Form.Group>

            <Button
              type='submit'
              variant='primary'
              className='mt-3'
              disabled={loadingUpdate || loadingUpload}
            >
              {productId ? 'تحديث المنتج' : 'إنشاء المنتج'}
            </Button>
          </Form>
        )}
      </FormContainer>
    </>
  );
};

export default VendorProductEditScreen;
