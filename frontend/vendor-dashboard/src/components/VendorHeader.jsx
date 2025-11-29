// src/components/VendorHeader.jsx
import React from 'react';
import { Navbar, Nav, Container, NavDropdown } from 'react-bootstrap';
import { FaSignOutAlt, FaBox, FaShoppingBag, FaChartLine } from 'react-icons/fa';
import { LinkContainer } from 'react-router-bootstrap';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { vendorLogout } from '../slices/vendorAuthSlice'; // تأكد من وجود دالة logout في slice

const VendorHeader = () => {
  const { vendorInfo } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logoutHandler = () => {
    dispatch(vendorLogout());
    navigate('/login');
  };

  return (
    <header>
      <Navbar bg='dark' variant='dark' expand='lg' collapseOnSelect>
        <Container>
          <LinkContainer to='/'>
            <Navbar.Brand>لوحة تحكم البائع</Navbar.Brand>
          </LinkContainer>
          <Navbar.Toggle aria-controls='basic-navbar-nav' />
          <Navbar.Collapse id='basic-navbar-nav'>
            <Nav className='ms-auto'>
              {vendorInfo ? (
                <NavDropdown title={vendorInfo.name || 'البائع'} id='username'>
                  <LinkContainer to='/profile'>
                    <NavDropdown.Item>الملف الشخصي</NavDropdown.Item>
                  </LinkContainer>
                  <NavDropdown.Item onClick={logoutHandler}>
                    <FaSignOutAlt /> خروج
                  </NavDropdown.Item>
                </NavDropdown>
              ) : (
                <LinkContainer to='/login'>
                  <Nav.Link>تسجيل الدخول</Nav.Link>
                </LinkContainer>
              )}
              
              {vendorInfo && (
                <>
                  <LinkContainer to='/'>
                    <Nav.Link><FaChartLine /> لوحة القيادة</Nav.Link>
                  </LinkContainer>
                  <LinkContainer to='/products'>
                    <Nav.Link><FaBox /> المنتجات</Nav.Link>
                  </LinkContainer>
                  <LinkContainer to='/orders'>
                    <Nav.Link><FaShoppingBag /> الطلبات</Nav.Link>
                  </LinkContainer>
                </>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  );
};

export default VendorHeader;
