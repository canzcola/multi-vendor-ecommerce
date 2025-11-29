/**
 * @fileoverview نموذج بيانات التصنيف (Category Model)
 * لتنظيم المنتجات في تصنيفات رئيسية وفرعية.
 */
import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'يجب توفير اسم التصنيف'],
    unique: true,
    trim: true
  },
  slug: {
    type: String,
    unique: true,
    lowercase: true,
    trim: true
  },
  description: String,
  
  // لدعم التصنيفات الفرعية (Self-Referencing)
  parentCategory: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    default: null
  },
  
  // أيقونة أو صورة التصنيف
  image: {
    public_id: String,
    url: String
  }
}, {
  timestamps: true
});

const Category = mongoose.model('Category', categorySchema);

export default Category;
