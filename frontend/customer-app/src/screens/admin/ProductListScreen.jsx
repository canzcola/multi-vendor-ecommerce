import React from 'react';
import { LinkContainer } from 'react-router-bootstrap';
import { Table, Button, Row, Col } from 'react-bootstrap';
import { FaEdit, FaTrash } from 'react-icons/fa';
import { useParams } from 'react-router-dom';
import Message from '../../components/Message';
import Loader from '../../components/Loader';
import Paginate from '../../components/Paginate'; // 🔑 افتراض توفير مكون الترقيم
import { toast } from 'react-toastify';

// 🔑 افتراض توفير هذه الـ Hooks في ملف productsApiSlice.js
import {
    useGetProductsQuery,
    useDeleteProductMutation,
    useCreateProductMutation,
} from '../../slices/productsApiSlice'; 

const ProductListScreen = () => {
    // جلب رقم الصفحة من الباراميترات لدعم الترقيم
    const { pageNumber } = useParams();

    // 1. جلب قائمة المنتجات (للمسؤول)
    const { data, isLoading, error, refetch } = useGetProductsQuery({ pageNumber });

    // 2. دوال التعديل والحذف
    const [deleteProduct, { isLoading: loadingDelete }] = useDeleteProductMutation();
    const [createProduct, { isLoading: loadingCreate }] = useCreateProductMutation();


    // 🔑 دالة حذف المنتج
    const deleteHandler = async (id) => {
        if (window.confirm('هل أنت متأكد من رغبتك في حذف هذا المنتج نهائيًا؟')) {
            try {
                await deleteProduct(id);
                toast.success('تم حذف المنتج بنجاح');
                refetch(); // إعادة جلب القائمة بعد الحذف
            } catch (err) {
                toast.error(err?.data?.message || err.error);
            }
        }
    };

    // 🔑 دالة إنشاء منتج تجريبي (للسرعة)
    const createProductHandler = async () => {
        if (window.confirm('هل أنت متأكد من رغبتك في إنشاء منتج تجريبي جديد؟')) {
            try {
                // هذا الـ Mutation يقوم بإنشاء منتج بالبيانات الافتراضية
                await createProduct(); 
                toast.success('تم إنشاء منتج تجريبي جديد');
                refetch(); // إعادة جلب القائمة
            } catch (err) {
                // قد يكون الخطأ هو "المنتج موجود" إذا كان الـ Backend يقوم بإنشاء اسم ثابت
                toast.error(err?.data?.message || err.error);
            }
        }
    };

    return (
        <>
            <Row className='align-items-center'>
                <Col>
                    <h1 className='text-center'>إدارة المنتجات</h1>
                </Col>
                
                {/* زر إنشاء منتج (يجب أن يؤدي إلى شاشة التعديل) */}
                <Col className='text-end'>
                    <Button className='my-3' onClick={createProductHandler} disabled={loadingCreate}>
                        <FaEdit /> إنشاء منتج تجريبي
                    </Button>
                </Col>
            </Row>

            {loadingDelete && <Loader />}
            {loadingCreate && <Loader />}
            
            {isLoading ? (
                <Loader />
            ) : error ? (
                <Message variant='danger'>{error?.data?.message || error.error}</Message>
            ) : (
                <>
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
                            {data.products.map((product) => (
                                <tr key={product._id}>
                                    <td>{product._id}</td>
                                    <td>{product.name}</td>
                                    <td>${product.price}</td>
                                    <td>{product.category}</td>
                                    <td>{product.brand}</td>
                                    <td>
                                        {/* زر التعديل (سيؤدي إلى شاشة تعديل المنتج) */}
                                        <LinkContainer to={`/admin/product/${product._id}/edit`}>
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
                    
                    {/* عرض الترقيم (Paginate) */}
                    <Paginate pages={data.pages} page={data.page} isAdmin={true} />
                </>
            )}
        </>
    );
};

export default ProductListScreen;
