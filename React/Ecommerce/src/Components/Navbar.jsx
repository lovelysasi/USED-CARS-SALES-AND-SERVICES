import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({count}) => {
    return (
        <div className='navbar-container'>
           
            <nav className='nav-links'>
            <Link to="/">HOME</Link>
            <Link to="/brands">BRANDS</Link>
            <Link to="/news">NEWS</Link>
            <Link to="/about">ABOUT</Link>
            <Link to="/contact">CONTACT</Link>
            </nav>
            <button >CART :{count}</button>
        </div>
    );
};

export default Navbar;