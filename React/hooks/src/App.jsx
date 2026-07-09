import React, { useState } from 'react';
import Arrayopr from './Arrayopr';
import Condition from './Condition';

const App = () => {
  let arr=[1,2,3,4,5]
  const [cardct,setcardct]=useState(0)
  const [arrvalue,setarr]=useState(arr);
  let arrobj=[
       {id:1,name:"iphone",age:1000 , img:"https://m.media-amazon.com/images/I/71N-VV1i1pL._SX679_.jpg"},
       {id:2,name:"samsung",age:500, img:"https://m.media-amazon.com/images/I/71N-VV1i1pL._SX679_.jpg"},
       {id:3,name:"googlepixel",age:400, img:"https://m.media-amazon.com/images/I/61d4Z3yKPAL._SX679_.jpg"},
  ]
  const[obj,setObj]= useState(arrobj)


  return (
    <div>
      <button>count : {cardct}</button>
            <h1>APP COMPONENT</h1>
    { /* <Arrayopr arrvalue={arrvalue} setarr={setarr} />  */}
    
      <Condition cardct={cardct} setcardct={setcardct} obj={obj} setObj={setObj} />
    </div>
  );
};

export default App;