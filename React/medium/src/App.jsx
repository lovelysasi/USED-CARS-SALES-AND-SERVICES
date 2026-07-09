import Compa from "./Components/Compa";
import Compb from "./Components/Compb";
import Compc from "./Components/Compc";
import Compd from "./Components/Compd";
const App = () => {
   var a=10;
   let arr=[1,2,3,4,5];
   const students = [
  { id: 1, name: "Rahul", age: 20, course: "BCA" },
  { id: 2, name: "Priya", age: 21, course: "BSc" },
  { id: 3, name: "Arjun", age: 22, course: "BTech" },
  { id: 4, name: "Sneha", age: 20, course: "BCom" }
];
const products = [
  {
    id: 1,
    name: "Laptop",
    price: 65000,
    category: "Electronics",
    stock: 10,
  },
  {
    id: 2,
    name: "Smartphone",
    price: 25000,
    category: "Electronics",
    stock: 15,
  },
  {
    id: 3,
    name: "Headphones",
    price: 3000,
    category: "Accessories",
    stock: 25,
  },
  {
    id: 4,
    name: "Smart Watch",
    price: 5000,
    category: "Wearables",
    stock: 20,
  },
  {
    id: 5,
    name: "Bluetooth Speaker",
    price: 2500,
    category: "Audio",
    stock: 18,
  },
];
  

  return (
    <div>
      <>
      <h1>COMPONENTS</h1>
      <Compa arr={arr} />
      <Compb a={a} />
      <Compc students={students} />
      <Compd products={products} />

      
      </>
    </div>
  );
};

export default App;