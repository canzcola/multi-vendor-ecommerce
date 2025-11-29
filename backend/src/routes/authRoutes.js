import express from 'express';
import { 
  registerUser, 
  loginUser, 
  getUserProfile, 
  updateUserProfile 
} from '../controllers/authController.js'; 
import { protect } from '../middleware/auth-middleware.js'; 

const router = express.Router();

// POST /api/v1/auth (التسجيل)
router.post('/', registerUser); 

// POST /api/v1/auth/login (تسجيل الدخول)
router.post('/login', loginUser);

// GET/PUT /api/v1/auth/profile (جلب وتحديث البروفايل)
router.route('/profile')
  .get(protect, getUserProfile)
  .put(protect, updateUserProfile);

export default router;
