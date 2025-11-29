// src/screens/VendorProductListScreen.jsx
import React from 'react';
import { Table, Button, Row, Col } from 'react-bootstrap';
import { FaEdit, FaTrash, FaPlus } from 'react-icons/fa';
import { LinkContainer } from 'react-router-bootstrap';
import { useNavigate } from 'react-router-dom'; // لتوجيه المستخدم بعد الإنشاء
import Message from '../components/Message';
import Loader from '../components/Loader';

import { 
  useGetVendorProductsQuery, 
  useDeleteVendorProductMutation, 
  useCreateVendorProductMutation 
} from '../slices/vendorApiSlice';

const VendorProductListScreen = () => {
  const navigate = useNavigate();
  
  // 1. جلب قائمة المنتجات
  const { data: products, isLoading, error, refetch } = useGetVendorProductsQuery();
  
  // 2. دالة حذف المنتج
  const [deleteProduct, { isLoading: loadingDelete }] = useDeleteVendorProductMutation();
  
  // 3. دالة إنشاء منتج جديد (Placeholder)
  const [createProduct, { isLoading: loadingCreate, error: errorCreate }] = useCreateVendorProductMutation();


  // --- معالج الحذف ---
  const deleteHandler = async (id) => {
    if (window.confirm('هل أنت متأكد من حذف هذا المنتج؟ لا يمكن التراجع عن هذا الإجراء.')) {
      try {
        await deleteProduct(id).unwrap();
        alert('تم حذف المنتج بنجاح');
        refetch(); // إعادة جلب القائمة بعد الحذف
      } catch (err) {
        alert(`فشل الحذف: ${err?.data?.message || err.error}`);
      }
    }
  };

  // --- معالج الإنشاء ---
  const createProductHandler = async () => {
    if (window.confirm('هل تريد إنشاء منتج جديد الآن؟ سيتم إنشاء بيانات مبدئية.')) {
      try {
        // إنشاء منتج بقيم افتراضية في الباك إند
        const newProduct = await createProduct().unwrap(); 
        
        // توجيه المستخدم مباشرة إلى شاشة التعديل لملء البيانات
        navigate(`/products/${newProduct._id}/edit`);
        
      } catch (err) {
        alert(`فشل الإنشاء: ${err?.data?.message || err.error}`);
      }
    }
  };

  return (
    <>
      <Row className='align-items-center'>
        <Col>
          <h1>منتجات متجري</h1>
        </Col>
        <Col className='text-end'>
          {/* زر إنشاء منتج جديد */}
          <Button className='btn-sm m-3' onClick={createProductHandler} disabled={loadingCreate}>
            <FaPlus /> إنشاء منتج
          </Button>
        </Col>
      </Row>
      
      {loadingDelete && <Loader />}
      {loadingCreate && <Loader />}
      {errorCreate && <Message variant='danger'>{errorCreate.data?.message || errorCreate.error}</Message>}

      {isLoading ? (
        <Loader />
      ) : error ? (
        <Message variant='danger'>{error?.data?.message || error.error}</Message>
      ) : (
        <Table striped bordered hover responsive className='table-sm'>
          <thead>
            <tr>
              <th>ID</th>
              <th>الاسم</th>
              <th>السعر</th>
              <th>الفئة</th>
              <th>البراند</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product._id}>
                <td>{product._id}</td>
                <td>{product.name}</td>
                <td>{product.price} ريال</td>
                <td>{product.category}</td>
                <td>{product.brand}</td>
                <td>
                  {/* زر التعديل */}
                  <LinkContainer to={`/products/${product._id}/edit`}>
                    <Button variant='light' className='btn-sm mx-2'>
                      <FaEdit />
                    </Button>
                  </LinkContainer>
                  {/* زر الحذف */}
                  <Button
                    variant='danger'
                    className='btn-sm'
                    onClick={() => deleteHandler(product._id)}
                  >
                    <FaTrash style={{ color: 'white' }} />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </>
  );
};

export default VendorProductListScreen;
