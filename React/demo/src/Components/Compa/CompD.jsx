

const CompD = ({arrobj}) => {
    return (
        <div>
            {arrobj.map((ele,index)=>{
                return(
                    <div key={index}>
                      <h3>{ele.id}</h3>
                        <h3>{ele.name}</h3>
                        <h4>{ele.age}</h4>
                    </div>
                )
            })}
            
        </div>
    );
};

export default CompD;