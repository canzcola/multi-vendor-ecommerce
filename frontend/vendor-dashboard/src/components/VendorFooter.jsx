// src/components/VendorFooter.jsx
import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const VendorFooter = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer>
      <Container>
        <Row>
          <Col className='text-center py-3'>
            <p>لوحة تحكم البائع &copy; {currentYear}</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default VendorFooter;
