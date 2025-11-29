/**
 * @fileoverview متحكم إدارة التصنيفات (Category Controller)
 * يحتوي على دوال CRUD للتصنيفات.
 */
import Category from '../models/categoryModel.js';
import asyncHandler from 'express-async-handler';
import slugify from 'slugify'; // لإنشاء الـ slug

// 1. إنشاء تصنيف جديد (Create Category) - للمسؤول فقط
// المسار: POST /api/v1/categories
const createCategory = asyncHandler(async (req, res) => {
  const { name, description, parentCategory, image } = req.body;

  if (!name) {
    res.status(400);
    throw new Error('يرجى توفير اسم التصنيف.');
  }

  // التحقق من وجود تصنيف بنفس الاسم
  const categoryExists = await Category.findOne({ name });
  if (categoryExists) {
    res.status(400);
    throw new Error('التصنيف موجود بالفعل.');
  }

  const category = await Category.create({
    name,
    slug: slugify(name, { lower: true, strict: true }), // توليد الـ slug
    description,
    parentCategory,
    image
  });

  res.status(201).json({
    success: true,
    message: 'تم إنشاء التصنيف بنجاح.',
    data: category
  });
});

// 2. جلب جميع التصنيفات (Read All Categories) - عام
// المسار: GET /api/v1/categories
const getCategories = asyncHandler(async (req, res) => {
  // جلب التصنيفات مع ربطها بالتصنيف الأب إن وجد
  const categories = await Category.find({})
    .populate('parentCategory', 'name slug'); 

  res.json({
    success: true,
    message: 'تم جلب جميع التصنيفات بنجاح.',
    data: categories,
    totalCount: categories.length
  });
});

// 3. جلب تصنيف واحد بالـ ID (Read Single Category) - عام
// المسار: GET /api/v1/categories/:id
const getCategoryById = asyncHandler(async (req, res) => {
  const category = await Category.findById(req.params.id)
    .populate('parentCategory', 'name slug');

  if (category) {
    res.json({
      success: true,
      message: 'تم جلب بيانات التصنيف بنجاح.',
      data: category
    });
  } else {
    res.status(404);
    throw new Error('التصنيف غير موجود.');
  }
});

// 4. تحديث تصنيف (Update Category) - للمسؤول فقط
// المسار: PUT /api/v1/categories/:id
const updateCategory = asyncHandler(async (req, res) => {
  const category = await Category.findById(req.params.id);

  if (!category) {
    res.status(404);
    throw new Error('التصنيف غير موجود.');
  }
  
  category.name = req.body.name || category.name;
  category.description = req.body.description || category.description;
  category.parentCategory = req.body.parentCategory || category.parentCategory;
  category.image = req.body.image || category.image;

  // تحديث الـ slug إذا تم تغيير الاسم
  if (req.body.name) {
    category.slug = slugify(req.body.name, { lower: true, strict: true });
  }

  const updatedCategory = await category.save();

  res.json({
    success: true,
    message: 'تم تحديث التصنيف بنجاح.',
    data: updatedCategory
  });
});

// 5. حذف تصنيف (Delete Category) - للمسؤول فقط
// المسار: DELETE /api/v1/categories/:id
const deleteCategory = asyncHandler(async (req, res) => {
  const category = await Category.findById(req.params.id);

  if (!category) {
    res.status(404);
    throw new Error('التصنيف غير موجود.');
  }
  
  // يجب إضافة منطق التحقق من وجود منتجات مرتبطة بهذا التصنيف ومنع الحذف إذا كان موجوداً

  await Category.deleteOne({ _id: req.params.id });

  res.json({
    success: true,
    message: 'تم حذف التصنيف بنجاح.',
    data: null
  });
});

export {
  createCategory,
  getCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
};
