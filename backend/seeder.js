// backend/seeder.js
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import users from './data/users.js'; 
import products from './data/products.js';
import User from './src/models/userModel.js'; 
import Product from './src/models/productModel.js'; 
import Order from './src/models/orderModel.js'; 
import connectDB from './src/config/db.js'; 

dotenv.config();

connectDB();

const importData = async () => {
  try {
    console.log('⏳ جاري حذف البيانات الموجودة...');
    
    // 1. حذف جميع البيانات الموجودة
    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();

    // 2. إدخال المستخدمين
    const createdUsers = await User.insertMany(users);
    
    // 3. تحديد المستخدم المدير لربط المنتجات به
    const adminUser = createdUsers.find(user => user.role === 'admin');

    // 4. ربط المنتجات بالمدير
    const sampleProducts = products.map(product => {
      return { 
        ...product, 
        // 🔑 التصحيح: ربط المنتج بحقل 'vendor' (بدلاً من 'user')
        vendor: adminUser._id 
      };
    });

    // 5. إدخال المنتجات
    await Product.insertMany(sampleProducts);

    console.log('✅ تم استيراد البيانات بنجاح!');
    process.exit();
  } catch (error) {
    console.error(`❌ خطأ في استيراد البيانات: ${error.message}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    console.log('⏳ جاري حذف جميع البيانات...');
    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();

    console.log('✅ تم حذف البيانات بنجاح!');
    process.exit();
  } catch (error) {
    console.error(`❌ خطأ في حذف البيانات: ${error.message}`);
    process.exit(1);
  }
};

// تشغيل السكريبت بناءً على الوسيط (Argument)
if (process.argv[2] === '-d') {
  destroyData(); 
} else {
  importData(); 
}
