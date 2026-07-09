

const Compb = ({arr}) => {
    return (
        <div>
           <h1>COMPONENT B</h1>
          {arr.map((Element,index)=>{
            return(
                <div key={index}>
                    <h1>{Element}</h1>
                </div>
            )
          })}
           
        </div>
    );
};

export default Compb;