import React from 'react';

const State = ({count,setCount}) => {
    const handle = () =>{
           setCount(a => a+1);
    }
    return (
        <div>
            <p>count :{count}</p>
            <button onClick={handle}>click</button>
        </div>
    );
};

export default State;