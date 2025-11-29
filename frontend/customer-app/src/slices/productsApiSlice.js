// frontend/src/slices/productsApiSlice.js

import { apiSlice } from './apiSlice';

// تحديد مسارات API
const PRODUCTS_URL = '/api/products';
const UPLOAD_URL = '/api/upload';

export const productsApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        
        // ==========================================================
        // QUERIES (جلب البيانات)
        // ==========================================================
        
        // 1. جلب المنتجات العامة مع الفلترة والتصفح
        getProducts: builder.query({
            query: ({ 
                keyword = '', 
                pageNumber = '', 
                category = '', 
                minPrice = '', 
                maxPrice = '', 
                rating = '', 
                brand = '' 
            }) => ({
                url: PRODUCTS_URL,
                params: { 
                    keyword, 
                    pageNumber,
                    category,
                    minPrice,
                    maxPrice,
                    rating,
                    brand
                }
            }),
            providesTags: ['Products'],
            keepUnusedDataFor: 5,
        }),

        // 2. جلب منتج واحد بالتفاصيل
        getProductDetails: builder.query({
            query: (productId) => ({
                url: `${PRODUCTS_URL}/${productId}`,
            }),
            keepUnusedDataFor: 5,
        }),

        // 3. جلب المنتجات الأكثر مبيعاً
        getBestsellers: builder.query({
            query: () => ({
                url: `${PRODUCTS_URL}/bestsellers`,
            }),
            providesTags: ['Products'],
            keepUnusedDataFor: 5,
        }),
        
        // 4. جلب قائمة فريدة بالعلامات التجارية
        getUniqueBrands: builder.query({
            query: () => ({
                url: `${PRODUCTS_URL}/uniquebrands`,
            }),
            providesTags: ['Products'],
            keepUnusedDataFor: 5,
        }),

        // 5. جلب المنتجات الأعلى تقييماً
        getTopProducts: builder.query({
            query: () => ({
                url: `${PRODUCTS_URL}/top`,
            }),
            keepUnusedDataFor: 5,
        }),


        // ==========================================================
        // MUTATIONS (تعديل البيانات)
        // ==========================================================

        // 6. إنشاء منتج جديد
        createProduct: builder.mutation({
            query: () => ({
                url: PRODUCTS_URL,
                method: 'POST',
            }),
            invalidatesTags: ['Products'],
        }),
        
        // 7. تحديث منتج موجود
        updateProduct: builder.mutation({
            query: (data) => ({
                url: `${PRODUCTS_URL}/${data.productId}`,
                method: 'PUT',
                body: data,
            }),
            invalidatesTags: ['Product'], 
        }),

        // 8. رفع صورة للمنتج
        uploadProductImage: builder.mutation({
            query: (data) => ({
                url: `${UPLOAD_URL}`, 
                method: 'POST',
                body: data,
            }),
        }),

        // 9. حذف منتج
        deleteProduct: builder.mutation({
            query: (productId) => ({
                url: `${PRODUCTS_URL}/${productId}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Products'],
        }),

        // 10. إنشاء تقييم/مراجعة للمنتج
        createReview: builder.mutation({
            query: (data) => ({
                url: `${PRODUCTS_URL}/${data.productId}/reviews`,
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['Product'],
        }),
    }),
});

// 🔑 تصدير جميع الـ Hooks اللازمة
export const {
    // Queries
    useGetProductsQuery,
    useGetProductDetailsQuery,
    useGetBestsellersQuery,
    useGetUniqueBrandsQuery,
    useGetTopProductsQuery,
    
    // Mutations
    useCreateProductMutation,
    useUpdateProductMutation,
    useUploadProductImageMutation,
    useDeleteProductMutation,
    useCreateReviewMutation,
} = productsApiSlice;
