import React, { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './Pages/Home';
import Navbar from './Components/Navbar';
import About from './Pages/About';
import Brands from './Pages/Brands';
import News from './Pages/News';
import Contact from './Pages/Contact';

const App = () => {
    const phone =[
    {id:1,type :"phone", model : "iphone 17" , price :79999, image:"https://www.apple.com/newsroom/images/2025/09/apple-debuts-iphone-17/geo/article/Apple-iPhone-17-hero-250909_inline.jpg.large_2x.jpg"},
    {id:2,type :"phone", model : "samsung" , price :49999, image:"https://m.media-amazon.com/images/I/81vxWpPpgNL.jpg"},
    {id:3,type :"phone", model : "IQ" , price :32999, image: "https://m.media-amazon.com/images/I/61pt59LW-lL._SL1200_.jpg"},
    {id:4,type :"phone", model : "OPPO" , price :29999, image: "https://image.oppo.com/content/dam/oppo/common/mkt/v2-2/oppo-a3-pro-5g-en/navigation/440_440-purple-2.png"},
    {id:5,type :"phone", model : "VIVO" , price :25999, image: "https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/1687943376643/03eecd9dfe8a5a05b89272c82963de51.png"},
    {id:6,type :"phone", model : "REALME" , price :20999, image: "https://tse2.mm.bing.net/th/id/OIP.G89DudzRtNfwbmAKZ480MAHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"},
   {id:7,type :"laptop", model : "ASUS" , price :75999, image: "https://m.media-amazon.com/images/I/61pt59LW-lL._SL1200_.jpg"},   
   {id:3,type :"laptop", model : "LOQ" , price :122999, image: "https://m.media-amazon.com/images/I/61pt59LW-lL._SL1200_.jpg"},
  ];
    

     const [obj,Setobj] =useState(phone);
     const [count,Setcount]=useState(0);
  return (
    <BrowserRouter>
    <div>
    <Navbar count={count} />
    </div>
      <Routes>
             <Route path='/' element={<Home/>}/>
            <Route path='/about' element={<About />} />
            <Route path='/brands' element={<Brands obj={obj} Setobj={Setobj} count={count} Setcount={Setcount} />}/>
            <Route path='/news' element={<News />} />
            <Route path='/contact' element={<Contact />}/>
      </Routes>
    </BrowserRouter>
  );
};

export default App;