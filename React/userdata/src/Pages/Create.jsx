
import axios from "axios";
import { Button, Label, TextInput } from "flowbite-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";



const Create = () => {
     const [formData,setFormData]=useState({
    productname:"",
    productimage:"",
    productdes:"",
    productprice:"",
});
const navigate =useNavigate();
const handleSubmit=async(e)=>{
    e.preventDefault();
    try {
        await axios.post("https://6a37d166c105017aa6395755.mockapi.io/v1/users",formData)
        navigate("/")
    } catch (error) {
 
       console.log(error);
              
    }


}

const handleChange =(e)=>{
    setFormData({...formData,[e.target.name]:e.target.value})

}



    return (
        <center>
    <form className="flex max-w-md flex-col gap-4" onSubmit={handleSubmit}><center>
      <div>
        <div className="mb-2 block">
          <Label htmlFor="productname" color="black" >Enter Your Productname</Label>
        </div>
        <TextInput id="productname" name="productname" type="productname" placeholder="productname" required shadow onChange={handleChange} value={formData.productname}/>
      </div>
      <div>
        <div className="mb-2 block">
          <Label htmlFor="productimage" color="black">Enter Your Productimage</Label>
        </div>
        <TextInput id="productimage" name="productimage" type="productimage" required shadow onChange={handleChange} value={formData.productimage} />
      </div>
      <div>
        <div className="mb-2 block">
          <Label htmlFor="productdes" color="black"> Enter Your Productdestination</Label>
        </div>
        <TextInput id="productdes" name="productdes" type="productdes" required shadow onChange={handleChange} value={formData.productdes} />
      </div>
      <div>
        <div className="mb-2 block">
          <Label htmlFor="productprice" color="black"> Enter Your Productprice</Label>
        </div>
        <TextInput id="productprice" name="productprice" type="productprice" required shadow onChange={handleChange} value={formData.productprice}/>
      </div>
      
      <Button type="create" color="green">        CREATE      </Button>
      </center>
    </form>
    </center>
 
  );
}

export default Create;