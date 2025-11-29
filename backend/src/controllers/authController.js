import asyncHandler from 'express-async-handler';
import User from '../models/userModel.js';
import generateToken from '../utils/generateToken.js';

// @desc    تسجيل مستخدم جديد
// @route   POST /api/v1/auth
// @access  عام (Public)
export const registerUser = asyncHandler(async (req, res) => {
  const { firstName, lastName, email, password, role, storeName } = req.body;
  const userExists = await User.findOne({ email });

  if (userExists) {
    res.status(400); 
    throw new Error('المستخدم مسجل بالفعل بهذا البريد الإلكتروني');
  }

  // إنشاء المستخدم وتشفير كلمة المرور تلقائيًا عبر userSchema.pre('save')
  const user = await User.create({
    firstName, lastName, email, password,
    role: role || 'customer',
    storeName: role === 'vendor' ? storeName : undefined,
  });

  if (user) {
    res.status(201).json({
      success: true,
      message: 'تم تسجيل المستخدم بنجاح.',
      data: {
        _id: user._id, firstName: user.firstName, lastName: user.lastName, email: user.email, role: user.role,
        token: generateToken(user._id),
      },
    });
  } else {
    res.status(400);
    throw new Error('بيانات مستخدم غير صالحة');
  }
});

// @desc    تسجيل دخول المستخدم والحصول على التوكن
// @route   POST /api/v1/auth/login
// @access  عام (Public)
export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  // ⬅️ جلب كلمة المرور المخزنة عبر .select('+password') للمقارنة
  const user = await User.findOne({ email }).select('+password'); 

  // السطر 56 الذي كان يظهر الخطأ
  if (user && (await user.matchPassword(password))) {
    res.json({
      success: true,
      message: 'تم تسجيل الدخول بنجاح.',
      data: {
        _id: user._id, firstName: user.firstName, lastName: user.lastName, email: user.email, role: user.role,
        token: generateToken(user._id),
      },
    });
  } else {
    res.status(401); 
    throw new Error('بريد إلكتروني أو كلمة مرور غير صحيحة');
  }
});

// @desc    الحصول على الملف الشخصي للمستخدم
// @route   GET /api/v1/auth/profile
// @access  محمي (Private)
export const getUserProfile = asyncHandler(async (req, res) => {
  // تم تخزين بيانات المستخدم (ما عدا كلمة المرور) في req.user بواسطة protect middleware
  const user = await User.findById(req.user._id).select('-password'); 

  if (user) {
    res.json({
      success: true,
      message: 'تم جلب بيانات الملف الشخصي.',
      data: {
        _id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
        storeName: user.storeName,
        isAvailable: user.isAvailable, 
        createdAt: user.createdAt,
      },
    });
  } else {
    res.status(404);
    throw new Error('المستخدم غير موجود');
  }
});

// @desc    تحديث الملف الشخصي للمستخدم
// @route   PUT /api/v1/auth/profile
// @access  محمي (Private)
export const updateUserProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (user) {
    user.firstName = req.body.firstName || user.firstName;
    user.lastName = req.body.lastName || user.lastName;
    user.email = req.body.email || user.email;

    // تشفير كلمة المرور الجديدة إذا تم إرسالها
    if (req.body.password) {
      user.password = req.body.password;
    }

    const updatedUser = await user.save();

    res.json({
      success: true,
      message: 'تم تحديث الملف الشخصي بنجاح.',
      data: {
        _id: updatedUser._id,
        firstName: updatedUser.firstName,
        lastName: updatedUser.lastName,
        email: updatedUser.email,
        role: updatedUser.role,
        token: generateToken(updatedUser._id),
      },
    });
  } else {
    res.status(404);
    throw new Error('المستخدم غير موجود');
  }
});
