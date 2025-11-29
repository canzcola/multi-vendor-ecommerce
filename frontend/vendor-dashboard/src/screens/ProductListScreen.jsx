import React from 'react';
import { useGetVendorProductsQuery } from '../slices/vendorApiSlice';
import Loader from '../components/Loader';
import Message from '../components/Message';

const ProductListScreen = () => {
  // 1. استخدام الـ Hook لجلب البيانات
  const { 
    data: products,         // البيانات المسترجعة (قائمة المنتجات)
    isLoading,              // حالة التحميل (صحيح أثناء جلب البيانات)
    error,                  // كائن الخطأ (في حالة فشل الطلب)
    refetch                 // دالة لإعادة جلب البيانات يدوياً
  } = useGetVendorProductsQuery();

  // 2. معالجة حالات التحميل والخطأ
  if (isLoading) {
    return <Loader />; // مكون لعرض مؤشر التحميل
  }

  if (error) {
    // عرض رسالة خطأ واضحة
    return <Message variant='danger'>{error?.data?.message || error.error}</Message>;
  }

  // 3. عرض البيانات في حالة نجاح الجلب
  return (
    <div>
      <h1>قائمة المنتجات</h1>
      <button onClick={refetch} className="btn btn-primary">
        تحديث القائمة
      </button>

      {/* التحقق من وجود المنتجات قبل العرض */}
      {products && products.length > 0 ? (
        <table className="table table-striped">
          <thead>
            <tr>
              <th>المعرف (ID)</th>
              <th>الاسم</th>
              <th>السعر</th>
              <th>الفئة</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product._id}>
                <td>{product._id}</td>
                <td>{product.name}</td>
                <td>{product.price} ر.س</td>
                <td>{product.category}</td>
                <td>
                  {/* هنا يمكنك إضافة أزرار التعديل والحذف */}
                  <button className="btn btn-sm btn-light">تعديل</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <Message>لا توجد منتجات لعرضها.</Message>
      )}
    </div>
  );
};

export default ProductListScreen;
