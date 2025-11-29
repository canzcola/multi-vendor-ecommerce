// admin-panel/src/screens/UserListScreen.jsx

import React from 'react';
import { 
  useGetUsersQuery, 
  useDeleteUserMutation, 
  useUpdateUserMutation // لإدارة الأدوار (Role Management)
} from '../slices/adminUsersApiSlice';

const UserListScreen = () => {
  // 1. جلب البيانات
  const { 
    data: users, 
    isLoading, 
    error, 
    refetch 
  } = useGetUsersQuery();

  // 2. خطاف الحذف (Mutation)
  const [deleteUser, { isLoading: isDeleting }] = useDeleteUserMutation();
  const [updateUser] = useUpdateUserMutation();

  const deleteHandler = async (id) => {
    if (window.confirm('هل أنت متأكد من حذف هذا المستخدم نهائياً؟')) {
      try {
        await deleteUser(id);
        alert('تم حذف المستخدم بنجاح');
        refetch(); 
      } catch (err) {
        alert(`فشل الحذف: ${err?.data?.message || err.error}`);
      }
    }
  };

  const toggleAdminHandler = async (user) => {
    const newRole = user.role === 'admin' ? 'user' : 'admin';
    try {
      await updateUser({ userId: user._id, role: newRole });
      alert(`تم تحديث دور المستخدم ${user.name} إلى ${newRole}`);
      refetch(); 
    } catch (err) {
      alert(`فشل التحديث: ${err?.data?.message || err.error}`);
    }
  };

  return (
    <>
      <h1>إدارة المستخدمين</h1>

      {isLoading && <h1>...جار التحميل</h1>}
      {error && <div className="alert alert-danger">خطأ: {error?.data?.message}</div>}
      {isDeleting && <h2>...جار الحذف</h2>} 

      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>الاسم</th>
            <th>البريد الإلكتروني</th>
            <th>الدور</th>
            <th>عمليات</th>
          </tr>
        </thead>
        <tbody>
          {users?.map((user) => (
            <tr key={user._id}>
              <td>{user._id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>
                <span className={`badge ${user.role === 'admin' ? 'bg-danger' : 'bg-success'}`}>
                    {user.role}
                </span>
              </td>
              <td>
                <button 
                  className="btn btn-sm btn-info me-2" 
                  onClick={() => toggleAdminHandler(user)}
                >
                  تغيير الدور
                </button>
                <button 
                  className="btn btn-sm btn-danger" 
                  onClick={() => deleteHandler(user._id)}
                >
                  حذف
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};

export default UserListScreen;
