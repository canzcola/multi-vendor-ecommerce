// backend/routes/uploadRoutes.js
import express from 'express';
import { upload, uploadFileMiddleware } from '../controllers/uploadController.js';

const router = express.Router();

// المسار: POST /api/uploads
// يتم استخدام 'upload.single('image')' كبرمجية وسيطة لـ Multer للتعامل مع حقل واحد اسمه 'image'
router.post('/', upload.single('image'), uploadFileMiddleware);

export default router;
