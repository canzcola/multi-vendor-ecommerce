// vendor-dashboard/src/screens/ProductEditScreen.jsx

import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  useGetProductDetailsQuery, 
  useUpdateProductMutation,
  useCreateProductMutation 
} from '../slices/vendorProductsApiSlice'; // يفترض أن هذه الخطافات تم حقنها في apiSlice

const ProductEditScreen = () => {
  const navigate = useNavigate();
  const { id: productId } = useParams(); // قد يكون undefined للإضافة الجديدة

  // حالة النموذج (Form State)
  const [name, setName] = useState('');
  const [price, setPrice] = useState(0);
  const [description, setDescription] = useState('');
  // ... (إضافة المزيد من الحقول مثل image, category, countInStock)

  // 1. جلب تفاصيل المنتج للتعديل (إذا كان productId موجوداً)
  const { 
    data: product, 
    isLoading: loadingDetails, 
    error: errorDetails 
  } = useGetProductDetailsQuery(productId, {
    skip: !productId, // تخطي الجلب إذا كان productId غير موجود (أي عملية إنشاء)
  });

  // 2. خطافات التعديل والإنشاء
  const [updateProduct, { isLoading: loadingUpdate }] = useUpdateProductMutation();
  const [createProduct, { isLoading: loadingCreate }] = useCreateProductMutation();

  // ملء النموذج بتفاصيل المنتج عند الجلب
  useEffect(() => {
    if (product) {
      setName(product.name);
      setPrice(product.price);
      setDescription(product.description);
      // ...
    }
  }, [product]);

  const submitHandler = async (e) => {
    e.preventDefault();
    
    // البيانات الجديدة أو المحدّثة
    const productData = {
      productId: productId, // قد يكون undefined عند الإنشاء
      name,
      price,
      description,
      // ...
    };

    try {
      if (productId) {
        // إذا كان productId موجودًا، استخدم التحديث
        await updateProduct(productData);
        alert('تم تحديث المنتج بنجاح');
      } else {
        // إذا كان productId غير موجود، استخدم الإنشاء
        await createProduct(productData);
        alert('تم إنشاء المنتج بنجاح');
      }
      navigate('/vendor/products'); // العودة إلى القائمة
    } catch (err) {
      alert(`فشل العملية: ${err?.data?.message || err.error}`);
    }
  };

  return (
    <>
      <form onSubmit={submitHandler}>
        <h1>{productId ? 'تعديل المنتج' : 'إنشاء منتج جديد'}</h1>
        
        {loadingDetails && <h2>...جار التحميل</h2>}
        {(loadingUpdate || loadingCreate) && <h2>...جار الحفظ</h2>}
        {errorDetails && <div className="alert alert-danger">خطأ: {errorDetails?.data?.message}</div>}

        {/* حقل الاسم */}
        <label htmlFor="name">اسم المنتج:</label>
        <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} required />
        
        {/* حقل السعر */}
        <label htmlFor="price">السعر:</label>
        <input type="number" id="price" value={price} onChange={(e) => setPrice(e.target.value)} required />
        
        {/* حقل الوصف */}
        <label htmlFor="description">الوصف:</label>
        <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} required />
        
        {/* ... المزيد من حقول النموذج ... */}
        
        <button type="submit" disabled={loadingUpdate || loadingCreate}>
          {productId ? 'تحديث' : 'إنشاء'}
        </button>
      </form>
    </>
  );
};

export default ProductEditScreen;
