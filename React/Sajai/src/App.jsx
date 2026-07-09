import React from 'react';
import About from './Pages/About';
import Blog from './Pages/Blog';
import FAQs from './Pages/FAQs';
import OurCapabilities from './Pages/OurCapabilities';
import Nav from './Components/Nav';
import Home from './Pages/Home'
import PackagingSolutions from './Pages/PackagingSolutions';
import ProductOfferings from './Pages/ProductOfferings';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { backgroundImage } from 'flowbite-react/plugin/tailwindcss/theme';

const App = () => {
  return (
    <BrowserRouter>
      <div>
        <Nav />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/ourcapabilities' element={<OurCapabilities />} />
          <Route path='/productofferings' element={<ProductOfferings />} />
          <Route path='/packagingsolutions' element={<PackagingSolutions />} />
          <Route path='/blog' element={<Blog />} />
          <Route path='/faqs' element={<FAQs />} />
        </Routes>
       
      </div>
    </BrowserRouter>
  );
};

export default App;