import React from 'react';
import { Navbar, NavbarBrand, NavbarCollapse, NavbarLink } from "flowbite-react";
import { Link } from 'react-router-dom';

const Nav = () => {
  return (
    <Navbar fluid rounded>
      <NavbarBrand as={Link} to="/">
        <img src="/favicon.svg" className="mr-3 h-6 sm:h-9" alt="Flowbite React Logo" />
        <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white"></span>
      </NavbarBrand>
      <NavbarCollapse>
        <NavbarLink as={Link} to="/about">About</NavbarLink>
        <NavbarLink as={Link} to="/ourcapabilities">Our Capabilities</NavbarLink>
        <NavbarLink as={Link} to="/productofferings">Product Offerings</NavbarLink>
        <NavbarLink as={Link} to="/packagingsolutions">Packaging Solutions</NavbarLink>
        <NavbarLink as={Link} to="/blog">Blog</NavbarLink>
        <NavbarLink as={Link} to="/faqs">FAQs</NavbarLink>
      </NavbarCollapse>
    </Navbar>
    
  );
};

export default Nav;