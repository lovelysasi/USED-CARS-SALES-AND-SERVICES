import { useState } from "react";


const Compd = ( {products} ) => {
    const [status,setStatus] =useState(0);
    const addition = () =>{
        setStatus((pre)=>pre+1);
    }
    const minus = () =>{
        setStatus((pre)=>pre-1);
    }

    return (
        <div>
               <h1><button>CART :{status}</button></h1>
            {products.map((Element)=>(
                <div key={Element.id}>
                    <h1>{Element.name}</h1>
                    <h2>{Element.price}</h2>
                    <button onClick={addition}>ADD TO CART</button>
                    <button onClick={minus}>REMOVE TO CART</button>
                </div>
            ))}
        </div>
    );
};

export default Compd;