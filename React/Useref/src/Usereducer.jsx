import {useReducer,} from 'react';
import ReducerAction from './ReducerAction';


const Usereducer = () => {
    const [state,dispatch]=useReducer(ReducerAction,0);
    return (
        <div>
            <h1>APP COMPONENT</h1>
            <h3>count : {state}</h3>
            <button onClick={()=>dispatch({type:'ADD'})}>ADD</button>
            <button onClick={()=>dispatch({type:'SUB'})}>SUB</button>
            
        </div> 
    );
};

export default Usereducer;