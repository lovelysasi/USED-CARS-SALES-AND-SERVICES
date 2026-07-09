import { useState } from "react";


const Compb = ({a}) => {
    const [ar,setar]=useState(a);
    return (
        <div>
          <button onClick={()=>setar(ar+1)}>{ar}</button>
        </div>
    );
};

export default Compb;