import React from 'react';
import { Link, Links } from 'react-router-dom';

const Navbar = () => {
    return (
        <div>
           <h1> Navbar</h1>
        <nav>
        <Link to={"/"} >home</Link>
        <Link to={"/about"}>About</Link>
        <Link to={"/help"}>Help</Link>
        <Link to={"/contact"}>Contact</Link>
        
        </nav>
        </div>
    );
};

export default Navbar;