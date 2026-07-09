import React, { useState } from 'react';
import State from './State';

const App = () => {
  let a=10;
  const [count,setCount]=useState(0);
  return (
    <div>
      <center>APP COMPONENT</center>
      
      <p>count : {count}</p>
      <State count={count} setCount={setCount}/>
      
      
      
    </div>
  );
};

export default App;