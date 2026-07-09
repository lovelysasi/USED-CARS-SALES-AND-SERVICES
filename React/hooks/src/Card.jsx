import React, { useState } from 'react';

const Card = ({item,setcardct}) => {
    const [Status,setStatus]=useState(true)
    const add=()=>{
        setStatus(false)
        setcardct((a)=>a+1)
    }
    const remove=()=>{
        setStatus(true)
        setcardct((a)=>a-1)
    }
     
    return (
        <div key={item.id}>
     
           {item.name} : {item.age} 
            {Status ? (
                <button onClick={add}>ADD TO CART</button>
            ):(
                <button onClick={remove}>REMOVE TO CART</button>
            )}
        </div>
    );
};

export default Card;