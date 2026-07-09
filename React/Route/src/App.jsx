import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './Pages/Home';
import About from './Pages/About';
import Contact from './Pages/Contact';
import Help from './Pages/Help';
import Product from './Pages/Product';
import Footet from './Components/Footet';
import Navbar from './Components/Navbar';
import Pagetnot from './Pages/Pagetnot';


const App = () => {
  return (
    <div>
      <BrowserRouter>
      <div>
        <Navbar />
        </div>
         <Routes>
         <Route path='/' element={<Home/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/contact' element={<Contact/>}/>
          <Route path='/help' element={<Help/>}/>
          <Route path='/product' element={<Product/>}/>
          <Route path='*' element={<Pagetnot/>} />
        </Routes>
        <div>
          <Footet />
        </div>
      
      </BrowserRouter>
      
      
    </div>
  );
};

export default App;