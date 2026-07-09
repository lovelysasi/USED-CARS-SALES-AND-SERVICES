import React, { useContext } from 'react';
import { myContext } from '../App';
import CompC from './CompC';


const CompB = () => {
     const [value,setValue] =useContext(myContext);
        const submit = ()=>{
            setValue((prev)=>prev-1);
        };
    return (
        <div>
            <h2>Components b</h2>
            <h3>count : {value}</h3>
            <button onClick={submit}>clickme</button>
            <CompC /> 
        </div>
    );
};

export default CompB;