import { useState } from "react";


const Compc = ( {students} ) => {
    const [list,setList]= useState(students);
   const add = (id) =>{
    setList(list.map((item)=>
            item.id ===id ? {...item,age:item.age+1} : item
    ));
   };

   const dec = (id) =>{
    setList(list.map((item)=>
            item.id ===id ? {...item,age:item.age-1} : item
    ));
   };

    

    return (
        <div>
            {list.map((Element)=>(
                <div key={Element.id}>
                <h1>{Element.name}</h1>
                <h2>{Element.age}</h2>
                    <button onClick={()=>add(Element.id)}>add the age</button>
                     <button onClick={() => dec(Element.id)}>minus the age</button>
               
                </div>
            ))}
        </div>
    );
};

export default Compc;