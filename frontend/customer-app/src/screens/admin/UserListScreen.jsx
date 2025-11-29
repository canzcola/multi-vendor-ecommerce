import React from 'react';
import { LinkContainer } from 'react-router-bootstrap';
import { Table, Button } from 'react-bootstrap';
import { FaTimes, FaTrash, FaEdit, FaCheck } from 'react-icons/fa';
import Message from '../../components/Message';
import Loader from '../../components/Loader';
import { toast } from 'react-toastify';
import {
    useGetUsersQuery,
    useDeleteUserMutation,
    useUpdateUserMutation, // 🔑 لتغيير حالة المدير/المستخدم
} from '../../slices/usersApiSlice';

const UserListScreen = () => {
    // 1. جلب قائمة المستخدمين
    const { data: users, isLoading, error, refetch } = useGetUsersQuery();

    // 2. دوال التعديل والحذف
    const [deleteUser, { isLoading: loadingDelete }] = useDeleteUserMutation();
    const [updateUser] = useUpdateUserMutation();

    const deleteHandler = async (id) => {
        if (window.confirm('هل أنت متأكد من رغبتك في حذف هذا المستخدم؟')) {
            try {
                await deleteUser(id);
                toast.success('تم حذف المستخدم بنجاح');
                refetch();
            } catch (err) {
                toast.error(err?.data?.message || err.error);
            }
        }
    };

    const toggleAdminHandler = async (user) => {
        try {
            await updateUser({ userId: user._id, isAdmin: !user.isAdmin });
            toast.success(`تم تغيير صلاحية المستخدم ${user.name}`);
            refetch();
        } catch (err) {
            toast.error(err?.data?.message || err.error);
        }
    };

    return (
        <>
            <h1 className='text-center'>المستخدمون</h1>
            
            {loadingDelete && <Loader />}
            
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
                            <th>البريد الإلكتروني</th>
                            <th>مدير</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                            <tr key={user._id}>
                                <td>{user._id}</td>
                                <td>{user.name}</td>
                                <td>
                                    <a href={`mailto:${user.email}`}>{user.email}</a>
                                </td>
                                
                                {/* عرض حالة المدير */}
                                <td>
                                    {user.isAdmin ? (
                                        <FaCheck style={{ color: 'green' }} />
                                    ) : (
                                        <FaTimes style={{ color: 'red' }} />
                                    )}
                                </td>
                                
                                <td>
                                    {/* زر التعديل (لفتح شاشة تعديل بيانات المستخدم) */}
                                    <LinkContainer to={`/admin/user/${user._id}/edit`}>
                                        <Button variant='light' className='btn-sm mx-2'>
                                            <FaEdit />
                                        </Button>
                                    </LinkContainer>
                                    
                                    {/* زر تبديل الصلاحية */}
                                     <Button
                                        variant='info'
                                        className='btn-sm mx-2'
                                        onClick={() => toggleAdminHandler(user)}
                                    >
                                        تبديل الصلاحية
                                    </Button>

                                    {/* زر الحذف */}
                                    <Button
                                        variant='danger'
                                        className='btn-sm'
                                        onClick={() => deleteHandler(user._id)}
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

export default UserListScreen;
