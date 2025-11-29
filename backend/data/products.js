// data/products.js (ملف بيانات المنتجات الثابتة)

const products = [
    // ------------------------------------------------------------------
    // 1. قسم الإلكترونيات (electronics)
    // ------------------------------------------------------------------
    {
        name: 'هاتف ذكي 5G فئة الرائد',
        image: '/images/phone.jpg',
        description: 'هاتف جديد بشاشة AMOLED بمعدل تحديث 120Hz وكاميرا 108MP.',
        brand: 'TechPro',
        category: 'electronics',
        price: 999.99,
        countInStock: 7,
        rating: 4.5,
        numReviews: 12,
        isBestseller: true, // مُضاف حديثاً
    },
    {
        name: 'سماعات أذن لاسلكية بخاصية إلغاء الضوضاء',
        image: '/images/earbuds.jpg',
        description: 'سماعات توفر صوت نقي وعزل فائق للضوضاء، تصلح للرياضة والمكالمات.',
        brand: 'AudioMax',
        category: 'electronics',
        price: 149.99,
        countInStock: 20,
        rating: 4.7,
        numReviews: 35,
        isBestseller: false,
    },
    {
        name: 'كمبيوتر محمول للألعاب بشاشة 15 بوصة',
        image: '/images/laptop_gaming.jpg',
        description: 'جهاز قوي بمعالج i9 وبطاقة رسومات RTX، مثالي للاعبين والمحترفين.',
        brand: 'GamerGear',
        category: 'electronics',
        price: 1899.00,
        countInStock: 5,
        rating: 4.8,
        numReviews: 20,
        isBestseller: true,
    },
    
    // ------------------------------------------------------------------
    // 2. قسم الملابس الرجالية (men)
    // ------------------------------------------------------------------
    {
        name: 'قميص رجالي قطني كلاسيكي',
        image: '/images/mens_shirt.jpg',
        description: 'قميص قطني 100% بتصميم عصري وألوان متعددة، مناسب للمكتب أو الخروج.',
        brand: 'StyleMan',
        category: 'men',
        price: 49.99,
        countInStock: 30,
        rating: 4.2,
        numReviews: 15,
        isBestseller: true,
    },
    {
        name: 'بنطلون جينز أزرق فاتح (قصة مستقيمة)',
        image: '/images/mens_jeans.jpg',
        description: 'جينز مريح وعملي، متوفر بمقاسات مختلفة.',
        brand: 'DenimPro',
        category: 'men',
        price: 69.99,
        countInStock: 40,
        rating: 4.4,
        numReviews: 22,
        isBestseller: false,
    },
    {
        name: 'حذاء رياضي جلد أسود',
        image: '/images/mens_sneakers.jpg',
        description: 'حذاء رياضي أنيق من الجلد الصناعي، يوفر دعمًا ممتازًا للقدم.',
        brand: 'StrideFit',
        category: 'men',
        price: 85.00,
        countInStock: 12,
        rating: 4.6,
        numReviews: 18,
        isBestseller: true,
    },

    // ------------------------------------------------------------------
    // 3. قسم الأزياء النسائية (women)
    // ------------------------------------------------------------------
    {
        name: 'فستان صيفي ماكسي مطبوع',
        image: '/images/womens_dress.jpg',
        description: 'فستان طويل بأكمام قصيرة، مثالي للنزهات الصيفية.',
        brand: 'ChicLady',
        category: 'women',
        price: 79.99,
        countInStock: 25,
        rating: 4.5,
        numReviews: 30,
        isBestseller: true,
    },
    {
        name: 'حقيبة يد جلدية كبيرة (لون بيج)',
        image: '/images/womens_bag.jpg',
        description: 'حقيبة عملية ذات جودة عالية، تتسع لجميع الأغراض اليومية.',
        brand: 'EleganceCo',
        category: 'women',
        price: 110.00,
        countInStock: 15,
        rating: 4.7,
        numReviews: 40,
        isBestseller: false,
    },
    {
        name: 'بلوزة حريرية بأكمام طويلة',
        image: '/images/womens_blouse.jpg',
        description: 'بلوزة حريرية ناعمة، لمظهر أنيق ومريح.',
        brand: 'SilkTouch',
        category: 'women',
        price: 55.00,
        countInStock: 18,
        rating: 4.1,
        numReviews: 10,
        isBestseller: false,
    },

    // ------------------------------------------------------------------
    // 4. قسم المستلزمات المنزلية (home)
    // ------------------------------------------------------------------
    {
        name: 'طقم أغطية سرير قطنية (5 قطع)',
        image: '/images/home_bedding.jpg',
        description: 'طقم فاخر من القطن المصري، يوفر أقصى درجات الراحة.',
        brand: 'HomeComfort',
        category: 'home',
        price: 89.99,
        countInStock: 10,
        rating: 4.6,
        numReviews: 25,
        isBestseller: true,
    },
    {
        name: 'ماكينة قهوة إسبريسو نصف أوتوماتيكية',
        image: '/images/home_coffee.jpg',
        description: 'تتيح لك إعداد قهوة بجودة المقهى في منزلك.',
        brand: 'BrewMaster',
        category: 'home',
        price: 320.00,
        countInStock: 8,
        rating: 4.9,
        numReviews: 50,
        isBestseller: true,
    },
    {
        name: 'مجموعة أواني طبخ غير لاصقة (10 قطع)',
        image: '/images/home_cookware.jpg',
        description: 'مجموعة متكاملة من الأواني المطلية بمادة غير لاصقة عالية الجودة.',
        brand: 'KitchenPro',
        category: 'home',
        price: 150.00,
        countInStock: 14,
        rating: 4.3,
        numReviews: 19,
        isBestseller: false,
    },

    // ------------------------------------------------------------------
    // 5. قسم الإكسسوارات (accessories)
    // ------------------------------------------------------------------
    {
        name: 'ساعة يد كلاسيكية جلدية مقاومة للماء',
        image: '/images/acc_watch.jpg',
        description: 'ساعة أنيقة بميناء بسيط وسوار من الجلد الطبيعي.',
        brand: 'TimeKeep',
        category: 'accessories',
        price: 199.99,
        countInStock: 15,
        rating: 4.8,
        numReviews: 28,
        isBestseller: true,
    },
    {
        name: 'نظارات شمسية مستقطبة بإطار معدني',
        image: '/images/acc_sunglasses.jpg',
        description: 'توفر حماية كاملة من الأشعة فوق البنفسجية وتصميم عصري.',
        brand: 'VisionPlus',
        category: 'accessories',
        price: 59.99,
        countInStock: 22,
        rating: 4.5,
        numReviews: 14,
        isBestseller: false,
    },
    {
        name: 'محفظة جلد طبيعي بثلاث طيات',
        image: '/images/acc_wallet.jpg',
        description: 'محفظة صغيرة الحجم وعملية، تحتوي على عدة جيوب للبطاقات.',
        brand: 'LeatherCraft',
        category: 'accessories',
        price: 39.00,
        countInStock: 35,
        rating: 4.3,
        numReviews: 17,
        isBestseller: false,
    },
];

export default products;
