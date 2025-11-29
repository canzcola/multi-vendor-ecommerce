// src/components/CheckoutSteps.jsx

import React from 'react';
import { Nav } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap'; // يستخدم للتنقل مع Bootstrap

const CheckoutSteps = ({ step1, step2, step3, step4 }) => {
  return (
    // 🔑 justify-content-center لوضع الروابط في المنتصف
    <Nav className='justify-content-center mb-4'> 
      
      {/* الخطوة 1: تسجيل الدخول */}
      <Nav.Item>
        {step1 ? (
          <LinkContainer to='/login'>
            <Nav.Link>تسجيل الدخول</Nav.Link>
          </LinkContainer>
        ) : (
          <Nav.Link disabled>تسجيل الدخول</Nav.Link>
        )}
      </Nav.Item>

      {/* الخطوة 2: الشحن */}
      <Nav.Item>
        {step2 ? (
          <LinkContainer to='/shipping'>
            <Nav.Link>الشحن</Nav.Link>
          </LinkContainer>
        ) : (
          <Nav.Link disabled>الشحن</Nav.Link>
        )}
      </Nav.Item>

      {/* الخطوة 3: الدفع */}
      <Nav.Item>
        {step3 ? (
          <LinkContainer to='/payment'>
            <Nav.Link>الدفع</Nav.Link>
          </LinkContainer>
        ) : (
          <Nav.Link disabled>الدفع</Nav.Link>
        )}
      </Nav.Item>

      {/* الخطوة 4: تقديم الطلب */}
      <Nav.Item>
        {step4 ? (
          <LinkContainer to='/placeorder'>
            <Nav.Link>تقديم الطلب</Nav.Link>
          </LinkContainer>
        ) : (
          <Nav.Link disabled>تقديم الطلب</Nav.Link>
        )}
      </Nav.Item>
    </Nav>
  );
};

export default CheckoutSteps;
