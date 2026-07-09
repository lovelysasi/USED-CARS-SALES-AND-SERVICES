import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from './Pages/Home';
import Create from './Pages/Create';
import Nav from './Components/Nav';
import Foot from './Components/Foot';
import Edit from './Pages/Edit';
import { useState } from "react";



const App = () => {
  const [id,setId] =useState(0);
  return (
    <div>
      <BrowserRouter>
      <div>
        <Nav />
        </div>
       
      <Routes>
        <Route path='/' element={<Home  setId={setId}/>} />
        <Route path='/create' element={<Create />} />
        <Route path='/edit/:edit' element={<Edit id={id} />} />

      </Routes>
      <div>
        <Foot />
      </div>


      </BrowserRouter>
    </div>
  );
};

export default App;