// backend/controllers/uploadController.js
import multer from 'multer';
import path from 'path';
import express from 'express';

const router = express.Router();

// 1. تحديد مكان حفظ الملفات واسمها
const storage = multer.diskStorage({
  destination(req, file, cb) {
    // حفظ الملفات في مجلد 'uploads'
    cb(null, 'uploads/'); 
  },
  filename(req, file, cb) {
    // تسمية الملف: الاسم الأصلي + التاريخ الحالي + امتداد الملف
    cb(
      null,
      `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`
    );
  },
});

// 2. فلترة أنواع الملفات المسموحة
function checkFileType(file, cb) {
  const filetypes = /jpe?g|png|webp/;
  const mimetypes = /image\/jpe?g|image\/png|image\/webp/;

  const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = mimetypes.test(file.mimetype);

  if (extname && mimetype) {
    return cb(null, true);
  } else {
    cb('Only images (jpg, jpeg, png, webp) allowed!');
  }
}

// 3. إعداد Multer للرفع
const upload = multer({
  storage,
  fileFilter: function (req, file, cb) {
    checkFileType(file, cb);
  },
});

// 4. دالة التحكم الفعلية (Middleware)
const uploadFileMiddleware = (req, res) => {
  // إذا تم الرفع بنجاح، يتم إرجاع مسار الملف
  if (req.file) {
    // يتم إرجاع المسار Relative Path (مثال: /uploads/image-16789.jpg)
    res.status(200).send({
      message: 'تم رفع الصورة بنجاح',
      image: `/${req.file.path}`, 
    });
  } else {
    // يتم إرجاع رسالة خطأ إذا لم يتم العثور على ملف
     res.status(400).send({ message: 'فشل رفع الصورة' });
  }
};

export { upload, uploadFileMiddleware };
