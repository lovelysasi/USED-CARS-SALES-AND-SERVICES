
import Card from './Card';

const Condition = ({obj,setObj,cardct,setcardct}) => {

    return (
        <div>

            <h1>LOGIN SUCCESSFULL</h1>
             {obj.map((item,index)=>{
                return(
                    <>
                    
                    <Card  item={item} setObj={setObj} setcardct={setcardct}/>
                    </>
                )
             })}
        </div>
    );
};

export default Condition;