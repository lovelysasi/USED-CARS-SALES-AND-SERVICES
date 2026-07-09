import React, { useEffect, useRef } from 'react';

  const Usereff = () => {
   const uref=useRef()
    useEffect(()=>{
         uref.current.focus();
    },[])
    return (
        <div>
          <h1>use ref</h1>
           <input type="text" placeholder="enter a name" ref={uref}/> 
        </div>
    );
};

export default Usereff;