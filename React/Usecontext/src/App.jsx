import React, { createContext, useContext, useState } from 'react';
import CompA from './Components/CompA';
import CompB from './Components/CompB';
import CompC from './Components/CompC';
import ComopD from './Components/CompD'

export const myContext = createContext("");

const App = () => {
  const [value,setValue] = useState(0);
  return (
    <div>
      <h1> WELCOME </h1>
      <h2>the value of the Components is : {value}</h2>
      <myContext.Provider value={[value, setValue]}  >
        <CompA />
        <CompB />
        
        </myContext.Provider> 


    </div>
  );
};

export default App;