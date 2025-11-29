// backend/controllers/adminController.js

import asyncHandler from 'express-async-handler';
import User from '../models/UserModel.js';
import Order from '../models/OrderModel.js';
// import Product from '../models/ProductModel.js'; // يمكن استخدامه لجلب إحصائيات المنتجات

// @desc    جلب جميع المستخدمين (لإدارة النظام)
// @route   GET /api/admin/users
// @access  Private/Admin
const getUsers = asyncHandler(async (req, res) => {
  // لا تستثنِ كلمة المرور في الـ Admin panel
  const users = await User.find({});
  res.json(users);
});

// @desc    حذف مستخدم
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (user) {
    // 🛑 حماية: لا يمكن للمدير حذف نفسه
    if (user.role === 'admin' && user._id.toString() === req.user._id.toString()) {
        res.status(400);
        throw new Error('لا يمكنك حذف حسابك الإداري.');
    }
    
    await user.deleteOne();
    res.json({ message: 'تم حذف المستخدم بنجاح' });
  } else {
    res.status(404);
    throw new Error('لم يتم العثور على المستخدم');
  }
});

// @desc    تحديث دور مستخدم (Role Update)
// @route   PUT /api/admin/users/:id
// @access  Private/Admin
const updateUserRole = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (user) {
    const { name, email, role } = req.body;
    
    user.name = name || user.name;
    user.email = email || user.email;
    
    // التحقق من الدور الجديد للتحديث
    if (['user', 'vendor', 'admin'].includes(role)) {
        user.role = role;
    }

    const updatedUser = await user.save();

    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      role: updatedUser.role,
    });
  } else {
    res.status(404);
    throw new Error('لم يتم العثور على المستخدم');
  }
});

// @desc    جلب إحصائيات لوحة التحكم والتحليلات
// @route   GET /api/admin/analytics/stats
// @access  Private/Admin
const getAnalytics = asyncHandler(async (req, res) => {
  // 1. إحصائيات المستخدمين
  const totalUsers = await User.countDocuments({});
  
  // 2. إحصائيات الطلبات والمبيعات
  const orders = await Order.aggregate([
    {
      $group: {
        _id: null,
        totalSales: { $sum: '$totalPrice' }, // مجموع سعر الطلبات بالكامل
        totalOrders: { $sum: 1 },
      },
    },
  ]);
  
  // 3. إحصائيات المنتجات (مثال مبسط)
  // const totalProducts = await Product.countDocuments({});

  const stats = {
    totalUsers,
    totalOrders: orders[0]?.totalOrders || 0,
    totalSales: orders[0]?.totalSales || 0,
    // totalProducts,
  };

  res.json(stats);
});

export { 
    getUsers, 
    deleteUser, 
    updateUserRole, 
    getAnalytics 
};
