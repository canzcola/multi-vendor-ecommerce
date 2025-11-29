// backend/src/controllers/productController.js

import asyncHandler from 'express-async-handler';
import Product from '../models/productModel.js'; 

// @desc    جلب جميع المنتجات مع دعم الفلترة والبحث والتصفح
// @route   GET /api/products
// @access  عام (Public)
const getProducts = asyncHandler(async (req, res) => {
    
    // 🔑 جلب معايير الفلترة من الاستعلام (req.query)
    const { 
        keyword, 
        pageNumber, 
        category, // معيار القسم
        minPrice, 
        maxPrice, 
        rating, 
        brand 
    } = req.query; 

    const pageSize = 8;
    const page = Number(pageNumber) || 1;

    let queryFilter = {};

    // 1. فلترة بالكلمة المفتاحية (البحث)
    if (keyword) {
        queryFilter.name = {
            $regex: keyword,
            $options: 'i', // غير حساسة لحالة الأحرف
        };
    }

    // 2. فلترة بالقسم (Category)
    // نستخدم 'category' فقط إذا كان موجوداً وغير فارغ
    if (category && category.trim() !== '') { 
        queryFilter.category = category; 
    }

    // 3. فلترة بالعلامة التجارية (Brand)
    if (brand && brand.trim() !== '') {
        queryFilter.brand = brand;
    }

    // 4. فلترة بالسعر (Price Range)
    let priceFilter = {};
    if (minPrice) {
        priceFilter.$gte = Number(minPrice);
    }
    if (maxPrice) {
        priceFilter.$lte = Number(maxPrice);
    }
    if (Object.keys(priceFilter).length > 0) {
        queryFilter.price = priceFilter;
    }
    
    // 5. فلترة بالتقييم (Rating)
    if (rating) {
        queryFilter.rating = { $gte: Number(rating) }; 
    }
    
    // جلب عدد المنتجات المطابقة للفلتر
    const count = await Product.countDocuments(queryFilter);
    // جلب المنتجات مع تطبيق الفلتر والتصفح
    const products = await Product.find(queryFilter)
        .limit(pageSize)
        .skip(pageSize * (page - 1));

    res.json({ products, page, pages: Math.ceil(count / pageSize) });
});

// @desc    جلب منتج واحد بواسطة ID
// @route   GET /api/products/:id
// @access  عام (Public)
const getProductById = asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id);
    if (product) {
        return res.json(product);
    } else {
        res.status(404);
        throw new Error('لم يتم العثور على المنتج');
    }
});

// @desc    جلب المنتجات الأكثر مبيعاً
// @route   GET /api/products/bestsellers
// @access  عام (Public)
const getBestsellers = asyncHandler(async (req, res) => {
    const bestsellers = await Product.find({ isBestseller: true }).limit(5); 
    res.json(bestsellers);
});

// @desc    جلب قائمة فريدة بالعلامات التجارية لغرض الفلترة
// @route   GET /api/products/uniquebrands
// @access  عام (Public)
const getUniqueBrands = asyncHandler(async (req, res) => {
    // جلب قيم حقل 'brand' الفريدة
    const brands = await Product.distinct('brand'); 
    const uniqueBrands = brands.filter(b => b && b.trim() !== ''); 
    res.json(uniqueBrands);
});

// @desc    جلب المنتجات الأعلى تقييماً
// @route   GET /api/products/top
// @access  عام (Public)
const getTopProducts = asyncHandler(async (req, res) => {
    // جلب المنتجات التي تقييمها أكبر من 3.5 وتصنيفها تنازلياً
    const products = await Product.find({ rating: { $gte: 3.5 } }).sort({ rating: -1 }).limit(3);
    res.json(products);
});

// @desc    إنشاء منتج جديد
// @route   POST /api/products
// @access  خاص/مدير (Private/Admin)
const createProduct = asyncHandler(async (req, res) => {
    // ... (منطق إنشاء المنتج) ...
    const product = new Product({
        name: 'اسم المنتج الإفتراضي',
        price: 0,
        user: req.user._id, 
        image: '/images/sample.jpg',
        brand: 'إفتراضي',
        category: 'إفتراضي',
        countInStock: 0,
        numReviews: 0,
        description: 'وصف إفتراضي',
    });
    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
});

// @desc    تحديث منتج موجود
// @route   PUT /api/products/:id
// @access  خاص/مدير (Private/Admin)
const updateProduct = asyncHandler(async (req, res) => {
    // ... (منطق تحديث المنتج) ...
    const product = await Product.findById(req.params.id);
    if (product) {
        // تحديث الحقول بناءً على req.body
        Object.assign(product, req.body);
        const updatedProduct = await product.save();
        res.json(updatedProduct);
    } else {
        res.status(404);
        throw new Error('لم يتم العثور على المنتج');
    }
});


// @desc    حذف منتج
// @route   DELETE /api/products/:id
// @access  خاص/مدير (Private/Admin)
const deleteProduct = asyncHandler(async (req, res) => {
    // ... (منطق حذف المنتج) ...
    const product = await Product.findById(req.params.id);
    if (product) {
        await Product.deleteOne({ _id: product._id });
        res.json({ message: 'تم حذف المنتج بنجاح' });
    } else {
        res.status(404);
        throw new Error('لم يتم العثور على المنتج');
    }
});


// @desc    إنشاء مراجعة/تقييم لمنتج
// @route   POST /api/products/:id/reviews
// @access  خاص (Private)
const createProductReview = asyncHandler(async (req, res) => {
    // ... (منطق إنشاء المراجعة) ...
    const { rating, comment } = req.body;
    const product = await Product.findById(req.params.id);

    if (product) {
        const review = {
            name: req.user.name,
            rating: Number(rating),
            comment,
            user: req.user._id,
        };
        // إضافة المراجعة وإعادة حساب التقييم
        product.reviews.push(review);
        product.numReviews = product.reviews.length;
        product.rating = product.reviews.reduce((acc, item) => item.rating + acc, 0) / product.reviews.length;

        await product.save();
        res.status(201).json({ message: 'تم إضافة التقييم بنجاح' });
    } else {
        res.status(404);
        throw new Error('لم يتم العثور على المنتج');
    }
});


// 🔑 تصدير جميع الدوال اللازمة
export {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
    createProductReview,
    getTopProducts,
    getBestsellers,      
    getUniqueBrands,     
};
