import asyncHandler from '../middleware/asyncHandler.js';
import Order from '../models/orderModel.js';
import Product from '../models/productModel.js';
import { calcPrices } from '../utils/calcPrices.js'; 
import { verifyPayPalPayment, checkIfNewTransaction } from '../utils/paypal.js';

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
const addOrderItems = asyncHandler(async (req, res) => {
  const { orderItems, shippingAddress, paymentMethod } = req.body;

  if (orderItems && orderItems.length === 0) {
    res.status(400);
    throw new Error('لا توجد عناصر في الطلب');
  } else {
    // جلب عناصر الطلب من قاعدة البيانات لتجنب تلاعب المستخدم بالأسعار
    const itemsFromDB = await Product.find({
      _id: { $in: orderItems.map((x) => x._id) },
    });

    // ربط عناصر الطلب ببيانات المنتج الحالية
    const dbOrderItems = orderItems.map((item) => {
      const dbItem = itemsFromDB.find((x) => x._id.toString() === item._id);
      if (!dbItem) {
        res.status(404);
        throw new Error(`لم يتم العثور على المنتج: ${item._id}`);
      }
      return {
        ...item,
        product: item._id, // ربط المنتج بالـ ID
        price: dbItem.price, // استخدام السعر من قاعدة البيانات
        _id: undefined, // إزالة الـ ID الخاص بالعنصر لعدم تضاربه مع الـ product ID
      };
    });

    // حساب الأسعار: سعر العناصر، تكلفة الشحن، الضريبة، والإجمالي
    const { itemsPrice, taxPrice, shippingPrice, totalPrice } = calcPrices(dbOrderItems);

    const order = new Order({
      user: req.user._id,
      orderItems: dbOrderItems,
      shippingAddress,
      paymentMethod,
      itemsPrice,
      taxPrice,
      shippingPrice,
      totalPrice,
    });

    const createdOrder = await order.save();
    res.status(201).json(createdOrder);
  }
});

// @desc    Get logged in user orders
// @route   GET /api/orders/myorders
// @access  Private
const getMyOrders = asyncHandler(async (req, res) => {
  // جلب الطلبات للمستخدم الحالي فقط
  const orders = await Order.find({ user: req.user._id });
  res.status(200).json(orders);
});

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate(
    'user',
    'name email'
  );

  if (order) {
    // التأكد من أن المستخدم إما هو صاحب الطلب أو مدير
    if (order.user._id.toString() === req.user._id.toString() || req.user.isAdmin) {
        res.status(200).json(order);
    } else {
        res.status(401);
        throw new Error('غير مصرح لك بمشاهدة هذا الطلب');
    }
  } else {
    res.status(404);
    throw new Error('لم يتم العثور على الطلب');
  }
});

// @desc    Update order to paid (PayPal)
// @route   PUT /api/orders/:id/pay
// @access  Private
const updateOrderToPaid = asyncHandler(async (req, res) => {
  // يجب عليك التأكد من أن هذا المسار محمي بـ 'protect'
  
  const { verified, value } = await verifyPayPalPayment(req.body.id);
  
  if (!verified) throw new Error('فشل التحقق من الدفع');

  // التحقق من أن الطلب ليس قديمًا بالفعل (تجنب الدفع المزدوج)
  const isNewTransaction = await checkIfNewTransaction(req.body.id);
  if (!isNewTransaction) throw new Error('تم تنفيذ هذه العملية مسبقًا');

  const order = await Order.findById(req.params.id);

  if (order) {
    // تحقق من أن قيمة الطلب المدفوعة تطابق الإجمالي
    const paidCorrectAmount = (
      order.totalPrice.toFixed(2) === value
    );

    if (!paidCorrectAmount) throw new Error('قيمة الدفع غير صحيحة');
    
    order.isPaid = true;
    order.paidAt = Date.now();
    order.paymentResult = {
      id: req.body.id,
      status: req.body.status,
      update_time: req.body.update_time,
      email_address: req.body.payer.email_address,
    };

    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } else {
    res.status(404);
    throw new Error('لم يتم العثور على الطلب');
  }
});

// @desc    Update order to delivered (Admin only)
// @route   PUT /api/orders/:id/deliver
// @access  Private/Admin
const updateOrderToDelivered = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (order) {
    order.isDelivered = true;
    order.deliveredAt = Date.now();

    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } else {
    res.status(404);
    throw new Error('لم يتم العثور على الطلب');
  }
});

// @desc    Get all orders (Admin only)
// @route   GET /api/orders
// @access  Private/Admin
const getOrders = asyncHandler(async (req, res) => {
  // جلب جميع الطلبات وتضمين معلومات المستخدم
  const orders = await Order.find({}).populate('user', 'id name');
  res.status(200).json(orders);
});

export {
  addOrderItems,
  getOrderById,
  updateOrderToPaid,
  updateOrderToDelivered,
  getMyOrders,
  getOrders,
};

