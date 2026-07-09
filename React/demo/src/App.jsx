
import Compa from './Components/Compa/Compa';
import Compc from './Components/Compa/Compc';
import Compb from './Components/Compa/Compb';
import CompD from './Components/Compa/CompD';

const App = () => {
  let a=80;
  let b="sasi";
  let arr=[1,2,3];
  const obj={name :"sasi",age:21}
  const arrobj=[
    {id:1,name:"sasi",age:21},
    {id:2,name:"abcd",age:22},
    {id:3,name:"kavi",age:23}
  ]
  return (
    <div>
      <h1>ALL COMPONENT</h1>
      <p>the value of a is {a}</p>
      <Compa a={a} b={b} />
      <Compb arr={arr}/>
      <Compc obj={obj}/>
      <CompD arrobj={arrobj} />
          </div>
  );
};

export default App;