import React, { useEffect, useState } from 'react';

const LifeCycle = () => {
    const [data,setData] = useState([])
    useEffect(()=>{
        funfetch();
    },[]);
        const funfetch = async ()=>{
            try {
                const res= await fetch('https://jsonplaceholder.typicode.com/posts');
                const result= await res.json();
                setData(result);
            } catch (error) {
                console.log(error);
            }
        }
    return (
        <div>
            <h1>app components</h1>
            {
                data.map((item)=>{
                    return(
                        
                        <div key={item.id}>
                            <h3> {item.title} </h3>
                            <h3> {item.body}  </h3>
                        </div>
                        
                    )
                })
            }
                 
                 
        </div>
    );
};

export default LifeCycle;