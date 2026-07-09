import React from 'react';

const Arrayopr = ({arrvalue,setarr}) => {
    const fun=(indexpos)=>{
           setarr((a)=>a.filter((Element,index)=> index !== indexpos));
    }
    return (
        <div>
            <h1>Array operation</h1>
            {arrvalue.map((Element,index)=>{
            return(
                <>
                <div key={index}>{Element}</div>
                <button onClick={()=>{fun(index)}}>remove</button>
                </>
            )
            })}
        </div>
    );
};

export default Arrayopr;