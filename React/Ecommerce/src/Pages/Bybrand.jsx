import React, { useState } from 'react';

const Bybrand = ({item,count,Setcount}) => {
    const [status,Setstatus] =useState(true);
    const add=()=>{
          Setstatus(false);
          Setcount((a)=>a+1);
    }
    const remove=()=>{
        Setstatus(true);
        Setcount((a)=>a-1);
    }
    return (
   
 <div
      style={{
        width: "200px",
        textAlign: "center",
        border: "1px solid #ccc",
        padding: "10px",
        borderRadius: "8px"
      }}
    >

      {/* ✅ 1. IMAGE FIRST */}
      <img 
        src={item.image} 
        alt={item.model} 
        style={{ width: "100%", height: "150px", objectFit: "cover" }}
      />
      
     {/* ✅ 2. MODEL */}
      <h3>{item.model}</h3>

      {/* ✅ 3. PRICE */}
      <p>₹{item.price}</p>

      {/* ✅ 4. BUTTON */}
            {status ? (
                <button onClick={add}>ADD TO CART</button>
            ):(
                <button onClick={remove}>REMOVE TO CART</button>
            )}
        </div>
    );
};

export default Bybrand;