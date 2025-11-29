// frontend/src/components/SliderComponent.jsx
import React from 'react';
import { Carousel, Image } from 'react-bootstrap';
import { Link } from 'react-router-dom';

// بيانات تجريبية للسلايدر (يمكن استبدالها بـ API لاحقًا)
const sliderItems = [
    { id: 1, image: '/images/slider-1.jpg', caption: 'تخفيضات العيد تصل إلى 50%', link: '/offers' },
    { id: 2, image: '/images/slider-2.jpg', caption: 'اكتشف أحدث الإلكترونيات', link: '/category/electronics' },
];

const SliderComponent = () => {
    return (
        <Carousel pause='hover' className='bg-dark mb-4 rounded shadow-lg'>
            {sliderItems.map(item => (
                <Carousel.Item key={item.id}>
                    <Link to={item.link}>
                        <Image 
                            src={item.image} 
                            alt={item.caption} 
                            fluid 
                            style={{ maxHeight: '450px', objectFit: 'cover', width: '100%' }}
                        />
                        <Carousel.Caption className='carousel-caption'>
                            <h2 className='text-white'>{item.caption}</h2>
                        </Carousel.Caption>
                    </Link>
                </Carousel.Item>
            ))}
        </Carousel>
    );
};

export default SliderComponent;
