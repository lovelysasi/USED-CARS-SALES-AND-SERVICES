import React, { useContext } from 'react';
import { myContext } from '../App';

const CompA = () => {
    const [value,setValue] =useContext(myContext);
    const submit = ()=>{
        setValue((prev)=>prev+1);
    };
    return (
        <div>
            <h3>count : {value}</h3>
            <button onClick={submit}>clickme</button>
        </div>
    );
};

export default CompA;