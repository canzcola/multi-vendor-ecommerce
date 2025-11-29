// frontend/src/components/PromotionBanner.jsx

import React from 'react';
import { Link } from 'react-router-dom';

const PromotionBanner = () => {
    return (
        <div className='my-5 p-5 bg-danger text-white rounded text-center shadow-lg'>
            <h1 className='display-4'>تخفيضات نهاية العام!</h1>
            <p className='lead'>خصم يصل إلى 70% على أكثر من 1000 منتج.</p>
            <Link to='/offers' className='btn btn-light btn-lg mt-3 fw-bold'>
                تسوق الآن!
            </Link>
        </div>
    );
};

export default PromotionBanner;
