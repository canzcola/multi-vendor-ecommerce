// backend/controllers/userController.js

import asyncHandler from 'express-async-handler';
import generateToken from '../utils/generateToken.js'; 
import User from '../models/userModel.js';
import Order from '../models/orderModel.js';   // مطلوب لأفضل التجار
import Product from '../models/productModel.js'; // 🔑 مطلوب لسجل التصفح


// **********************************************
// ********* الدوال الأساسية (المصادقة/Profile) *********
// **********************************************

// @desc    المصادقة/تسجيل دخول المستخدم
// @route   POST /api/users/auth
// @access  عام (Public)
const authUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
        generateToken(res, user._id); 
        res.status(200).json({ _id: user._id, name: user.name, email: user.email, role: user.role });
    } else {
        res.status(401); 
        throw new Error('بريد إلكتروني أو كلمة مرور غير صالحة');
    }
});

// @desc    تسجيل مستخدم جديد
// @route   POST /api/users
// @access  عام (Public)
const registerUser = asyncHandler(async (req, res) => {
    // ... منطق التسجيل ...
});

// @desc    تسجيل خروج المستخدم
// @route   POST /api/users/logout
// @access  خاص (Private)
const logoutUser = (req, res) => {
    // ... منطق تسجيل الخروج ...
};

// @desc    جلب ملف تعريف المستخدم
// @route   GET /api/users/profile
// @access  خاص (Private)
const getUserProfile = asyncHandler(async (req, res) => {
    // ... منطق جلب البروفايل ...
});

// @desc    تحديث ملف تعريف المستخدم
// @route   PUT /api/users/profile
// @access  خاص (Private)
const updateUserProfile = asyncHandler(async (req, res) => {
    // ... منطق تحديث البروفايل ...
});


// **********************************************
// ********* دوال سجل التصفح (History) 🔑🔑🔑 *********
// **********************************************

// @desc    إضافة منتج إلى سجل تصفح المستخدم
// @route   POST /api/users/history/add
// @access  خاص (Private)
const addProductToHistory = asyncHandler(async (req, res) => {
    const user = req.user; 
    const { productId } = req.body;

    const productExists = await Product.findById(productId);
    if (!productExists) {
        res.status(404);
        throw new Error('المنتج غير موجود');
    }

    const MAX_HISTORY = 10;
    
    // تحويل الـ IDs إلى سلاسل للمقارنة والتعامل مع السجل
    let history = user.browsingHistory.map(id => id.toString()); 

    // 1. إزالة المنتج إذا كان موجودًا مسبقًا (لنقله إلى البداية)
    const existingIndex = history.indexOf(productId);
    if (existingIndex > -1) {
        history.splice(existingIndex, 1);
    }

    // 2. إضافة المنتج الجديد إلى بداية القائمة
    history.unshift(productId);

    // 3. تقييد حجم السجل
    if (history.length > MAX_HISTORY) {
        history = history.slice(0, MAX_HISTORY);
    }
    
    user.browsingHistory = history;
    await user.save();

    res.status(200).json({ message: 'تم تحديث سجل التصفح بنجاح' });
});


// @desc    جلب سجل التصفح الخاص بالمستخدم
// @route   GET /api/users/history
// @access  خاص (Private)
const getBrowsingHistory = asyncHandler(async (req, res) => {
    const user = req.user; 

    // جلب المستخدم وتعبئة (populate) بيانات المنتجات من حقل browsingHistory
    const history = await User.findById(user._id)
        .select('browsingHistory')
        .populate({
            path: 'browsingHistory',
            select: 'name image price rating numReviews', 
        });

    res.json({ products: history.browsingHistory });
});


// **********************************************
// ********* الدوال الخاصة بالمدير والتجار *********
// **********************************************

// @desc    جلب جميع المستخدمين
// @route   GET /api/users
// @access  خاص/مدير (Private/Admin)
const getUsers = asyncHandler(async (req, res) => {
    // ... منطق جلب جميع المستخدمين ...
});

// @desc    جلب تاجر واحد
// @route   GET /api/users/:id
// @access  خاص/مدير (Private/Admin)
const getUserById = asyncHandler(async (req, res) => {
    // ... منطق جلب مستخدم واحد ...
});

// @desc    تحديث مستخدم
// @route   PUT /api/users/:id
// @access  خاص/مدير (Private/Admin)
const updateUser = asyncHandler(async (req, res) => {
    // ... منطق تحديث مستخدم ...
});


// @desc    حذف مستخدم
// @route   DELETE /api/users/:id
// @access  خاص/مدير (Private/Admin)
const deleteUser = asyncHandler(async (req, res) => {
    // ... منطق حذف مستخدم ...
});

// @desc    جلب التجار الأكثر مبيعاً
// @route   GET /api/users/topvendors
// @access  عام (Public)
const getTopVendors = asyncHandler(async (req, res) => {
    // ... منطق Aggregation لجلب أفضل التجار ...
});


// 🔑 تصدير جميع الدوال التي ستستخدم في userRoutes.js
export {
    authUser,
    registerUser,
    logoutUser,
    getUserProfile,
    updateUserProfile,
    addProductToHistory, // 🔑 تصدير الدالة الجديدة
    getBrowsingHistory,  // 🔑 تصدير الدالة الجديدة
    getUsers,
    getUserById,
    updateUser,
    deleteUser,
    getTopVendors,
};
