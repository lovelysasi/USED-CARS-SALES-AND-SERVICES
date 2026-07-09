import React, { useContext } from 'react';
import { myContext } from '../App';


const CompC = () => {
     const [value,setValue] =useContext(myContext);
            const submit = ()=>{
                setValue((prev)=>prev+10);
            };
    return (
        <div>
            <h2>Components c</h2>
            <h3>count : {value}</h3>
            <button onClick={submit}>clickme</button>
        </div>
    );
};

export default CompC;