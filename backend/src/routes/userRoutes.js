// backend/routes/userRoutes.js
import express from 'express';
import { 
  authUser,
  registerUser,
  logoutUser,
  getUserProfile,
  updateUserProfile,
  getUsers,     // وظيفة المدير
  getUserById,  // وظيفة المدير
  deleteUser,   // وظيفة المدير
  updateUser,   // وظيفة المدير
} from '../controllers/userController.js'; 
// تأكد من استيراد الـ Middlewares للحماية
import { protect, authorizeAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

// --- مسارات عامة (Public) ---

// مسار التسجيل: POST /api/users
router.route('/').post(registerUser); 

// مسار تسجيل الدخول (المصادقة): POST /api/users/login (أو /auth)
// 🔑 هذا هو المسار الذي تحتاج إلى التأكد من تطابقه مع الواجهة الأمامية
router.post('/auth', authUser); 

// مسار تسجيل الخروج: POST /api/users/logout
router.post('/logout', logoutUser); 

// --- مسارات خاصة (Private) ---

// مسار الملف الشخصي (GET لعرضه، PUT لتحديثه)
// المسار: /api/users/profile
router.route('/profile')
  .get(protect, getUserProfile)
  .put(protect, updateUserProfile);

// --- مسارات المدير (Admin Only) ---

// مسار جلب جميع المستخدمين (Admin) والتسجيل
// المسار: /api/users (يجب أن يكون GET بعد مسار الـ POST في الأعلى)
router.route('/').get(protect, authorizeAdmin, getUsers);

// مسارات التعامل مع مستخدم محدد بالـ ID (Admin)
// المسار: /api/users/:id
router.route('/:id')
  .delete(protect, authorizeAdmin, deleteUser)
  .get(protect, authorizeAdmin, getUserById)
  .put(protect, authorizeAdmin, updateUser);  

export default router;
