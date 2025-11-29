// backend/controllers/vendorController.js
import asyncHandler from '../middleware/asyncHandler.js';
import Product from '../models/productModel.js';
import Order from '../models/orderModel.js';

// ===================================
// إدارة المنتجات (Product Management)
// ===================================

// @desc    إنشاء منتج جديد بواسطة البائع (Placeholder)
// @route   POST /api/vendors/products
// @access  Private/Vendor
const createVendorProduct = asyncHandler(async (req, res) => {
  const product = new Product({
    name: 'منتج جديد (تحتاج إلى التعديل)',
    price: 0,
    user: req.user._id, 
    vendor: req.user._id, // ربط المنتج بالبائع المسجل دخوله
    image: '/images/sample.jpg',
    brand: 'غير محدد',
    category: 'غير مصنف',
    countInStock: 0,
    numReviews: 0,
    description: 'الوصف الأولي للمنتج.',
  });

  const createdProduct = await product.save();
  res.status(201).json(createdProduct);
});

// @desc    جلب جميع منتجات البائع الحالي
// @route   GET /api/vendors/products
// @access  Private/Vendor
const getVendorProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({ vendor: req.user._id });
  res.json(products);
});

// @desc    جلب تفاصيل منتج واحد يخص البائع
// @route   GET /api/vendors/products/:id
// @access  Private/Vendor
const getVendorProductDetails = asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id);
    
    if (product) {
        // تأكد من أن البائع هو المالك قبل إرسال التفاصيل
        if (product.vendor.toString() !== req.user._id.toString()) {
            res.status(401);
            throw new Error('غير مصرح: هذا المنتج لا يخص متجرك');
        }
        res.json(product);
    } else {
        res.status(404);
        throw new Error('المنتج غير موجود');
    }
});


// @desc    تحديث منتج معين للبائع
// @route   PUT /api/vendors/products/:id
// @access  Private/Vendor
const updateVendorProduct = asyncHandler(async (req, res) => {
  const { name, price, description, image, brand, category, countInStock } = req.body;
  
  const product = await Product.findById(req.params.id);

  if (product) {
    // التحقق من أن البائع الحالي يمتلك المنتج فعلاً
    if (product.vendor.toString() !== req.user._id.toString()) {
      res.status(401);
      throw new Error('غير مصرح: هذا المنتج لا يخص هذا البائع');
    }

    product.name = name;
    product.price = price;
    product.description = description;
    product.image = image;
    product.brand = brand;
    product.category = category;
    product.countInStock = countInStock;

    const updatedProduct = await product.save();
    res.json(updatedProduct);
  } else {
    res.status(404);
    throw new Error('المنتج غير موجود');
  }
});

// @desc    حذف منتج معين للبائع
// @route   DELETE /api/vendors/products/:id
// @access  Private/Vendor
const deleteVendorProduct = asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id);

    if (product) {
        // التحقق من الملكية قبل الحذف
        if (product.vendor.toString() !== req.user._id.toString()) {
            res.status(401);
            throw new Error('غير مصرح: هذا المنتج لا يخص هذا البائع');
        }
        
        await Product.deleteOne({ _id: product._id });
        res.status(200).json({ message: 'تم حذف المنتج بنجاح' });
    } else {
        res.status(404);
        throw new Error('المنتج غير موجود');
    }
});


// ===================================
// إدارة الطلبات والإحصائيات
// ===================================

// @desc    عرض إحصائيات البائع (المبيعات والأرباح)
// @route   GET /api/vendors/dashboard
// @access  Private/Vendor
const getVendorDashboardStats = asyncHandler(async (req, res) => {
  // 1. جلب IDs منتجات البائع
  const vendorProducts = await Product.find({ vendor: req.user._id }).select('_id');
  const productIds = vendorProducts.map(p => p._id);

  // 2. جلب الطلبات المدفوعة التي تحتوي على منتجات البائع
  const orders = await Order.find({
      isPaid: true,
      'orderItems.product': { $in: productIds }
  });
  
  // 3. (يجب تحسين منطق حساب الأرباح لاحقًا)
  const totalSales = orders.reduce((acc, order) => {
      // **تبسيط:** للحصول على قيمة أكثر دقة، يجب تصفية orderItems وحساب سعر منتجات البائع فقط.
      return acc + order.totalPrice; 
  }, 0);


  res.json({
      totalSales: totalSales.toFixed(2),
      totalOrders: orders.length,
      productCount: productIds.length,
  });
});


// @desc    جلب طلبات البائع (التي تحتوي على منتجاته)
// @route   GET /api/vendors/orders
// @access  Private/Vendor
const getVendorOrders = asyncHandler(async (req, res) => {
  // جلب الطلبات التي تحتوي على منتجات هذا البائع
  const vendorProductIds = await Product.find({ vendor: req.user._id }).select('_id');
  
  const orders = await Order.find({ 
      'orderItems.product': { 
          $in: vendorProductIds // ابحث عن الطلبات التي تحتوي على أي من منتجات البائع
      }
    })
    .populate('user', 'id name email')
    .sort({ createdAt: -1 });

  res.json(orders);
});

// @desc    تحديث حالة توصيل عنصر طلب معين يخص البائع
// @route   PUT /api/vendors/orders/:orderId/items/:itemId
// @access  Private/Vendor
const updateOrderItemDeliveryStatus = asyncHandler(async (req, res) => {
    const { orderId, itemId } = req.params;
    const { isDelivered } = req.body; 

    const order = await Order.findById(orderId).populate('orderItems.product');

    if (!order) {
        res.status(404);
        throw new Error('الطلب غير موجود');
    }

    const orderItem = order.orderItems.find(item => item._id.toString() === itemId);

    if (!orderItem) {
        res.status(404);
        throw new Error('عنصر الطلب غير موجود ضمن هذا الطلب');
    }

    // التحقق من أن المنتج يخص هذا البائع
    if (!orderItem.product || orderItem.product.vendor.toString() !== req.user._id.toString()) {
        res.status(401);
        throw new Error('غير مصرح: هذا العنصر لا يخص متجرك');
    }

    // تحديث حالة التوصيل لعنصر الطلب
    // **ملاحظة:** هذا يفترض أنك أضفت حقلي `isDelivered` و `deliveredAt` داخل `orderItemSchema`.
    orderItem.isDelivered = isDelivered;
    orderItem.deliveredAt = isDelivered ? Date.now() : undefined;
    
    // وضع علامة التعديل على المصفوفة لضمان حفظ التغييرات في Mongoose
    order.markModified('orderItems');

    await order.save();
    res.json({ message: 'تم تحديث حالة توصيل العنصر بنجاح' });
});

export { 
    createVendorProduct, 
    getVendorProducts, 
    getVendorProductDetails, 
    updateVendorProduct,
    deleteVendorProduct, // تم تصديرها
    getVendorOrders,
    getVendorDashboardStats,
    updateOrderItemDeliveryStatus // تم تصديرها
};
