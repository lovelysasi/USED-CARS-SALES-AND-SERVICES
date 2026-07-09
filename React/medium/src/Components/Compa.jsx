const Compa = ({ arr }) => {
  return (
    <div>
        {arr.map((Element,index)=>(
            <div key={index}>
                <h2>{Element}</h2>
                </div>
        ))}
      
    </div>
  );
};

export default Compa;