import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <div>
       <Navbar expand="lg" className="bg-dark ">
      <Container>
        <Navbar.Brand href="#home" className='text-light fs-2'>ShopNShop</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="/" className='text-light'>Home</Nav.Link>
            <Nav.Link href="/products" className='text-light'>View All Products</Nav.Link>
           
          </Nav>
          <Nav className="ms-auto">
            <Link to={"/wishlist"}>
              <button  className='btn text-light'>Wishlist</button>

            </Link>
             <Link to={"/cart"}>
              <button  className='btn text-light'>Cart</button>

            </Link>
           
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </div>
  )
}

export default Header
