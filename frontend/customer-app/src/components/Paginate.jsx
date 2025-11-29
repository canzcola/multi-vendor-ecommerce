// frontend/src/components/Paginate.jsx

import React from 'react';
import { Pagination } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';

const Paginate = ({ pages, page, isAdmin = false, keyword = '', category = '', brand = '', minPrice = '', maxPrice = '', rating = '' }) => {
    
    // 🔑 دالة لبناء الـ Query String
    const buildQueryString = (pageNum) => {
        // ابدأ بناء سلسلة الاستعلام بعلامة الاستفهام
        let query = `?pageNumber=${pageNum}`;
        if (keyword) query += `&keyword=${keyword}`;
        if (category) query += `&category=${category}`;
        if (brand) query += `&brand=${brand}`;
        if (minPrice) query += `&minPrice=${minPrice}`;
        if (maxPrice) query += `&maxPrice=${maxPrice}`;
        if (rating) query += `&rating=${rating}`;
        return query;
    };

    // 🔑 دالة لبناء كائن مسار react-router-dom
    const buildLinkTo = (pageNum) => {
        const pathName = !isAdmin ? '/search' : '/admin/productlist';
        const searchString = buildQueryString(pageNum);
        
        // 🔑 الحل: إرجاع كائن يفصل المسار عن معايير الاستعلام
        return {
            pathname: pathName,
            search: searchString, // 💡 وضع سلسلة الاستعلام الكاملة هنا
        };
    };

    return (
        pages > 1 && (
            <Pagination className='justify-content-center my-3'>
                {[...Array(pages).keys()].map((x) => (
                    <LinkContainer
                        key={x + 1}
                        // 🔑 استخدام دالة بناء الكائن المُصححة
                        to={buildLinkTo(x + 1)}
                    >
                        <Pagination.Item active={x + 1 === page}>{x + 1}</Pagination.Item>
                    </LinkContainer>
                ))}
            </Pagination>
        )
    );
};

export default Paginate;
