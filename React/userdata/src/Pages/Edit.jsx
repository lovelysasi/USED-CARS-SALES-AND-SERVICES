import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Label, TextInput } from "flowbite-react";
import axios from "axios";
const Edit = ({ id }) => {
  const navigate = useNavigate();

  const [editFormData, setEditFormData] = useState({
    productname: "",
    productimage: "",
    productdes: "",
    productprice: "",
  });



  const fetchData = async () => {
    await axios.get(`https://6a37d166c105017aa6395755.mockapi.io/v1/users/${id}`)
      .then((res) => setEditFormData(res.data))
      .catch((error) => console.log(error));
  }
  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditFormData((previousData) => ({
      ...previousData,
      [name]: value
    }))

  }
  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.put(`https://6a37d166c105017aa6395755.mockapi.io/v1/users/${id}`, editFormData)
      .then((res) => res.data)
      .catch((error) => console.log(error));
    navigate("/");
  }

  return (
    <div>
      <center>
        <form className="flex max-w-md flex-col gap-4" onSubmit={handleSubmit}><center>
          <div>
            <div className="mb-2 block">
              <Label htmlFor="productname" color="black" >Enter Your Productname</Label>
            </div>
            <TextInput id="productname" name="productname" type="productname" placeholder="productname" required shadow onChange={handleChange} value={editFormData.productname} />
          </div>
          <div>
            <div className="mb-2 block">
              <Label htmlFor="productimage" color="black">Enter Your Productimage</Label>
            </div>
            <TextInput id="productimage" name="productimage" type="productimage" required shadow onChange={handleChange} value={editFormData.productimage} />
          </div>
          <div>
            <div className="mb-2 block">
              <Label htmlFor="productdes" color="black"> Enter Your Productdestination</Label>
            </div>
            <TextInput id="productdes" name="productdes" type="productdes" required shadow onChange={handleChange} value={editFormData.productdes} />
          </div>
          <div>
            <div className="mb-2 block">
              <Label htmlFor="productprice" color="black"> Enter Your Productprice</Label>
            </div>
            <TextInput id="productprice" name="productprice" type="productprice" required shadow onChange={handleChange} value={editFormData.productprice} />
          </div>

          <Button type="create" color="green">        UPDATE      </Button>
        </center>
        </form>
      </center>


    </div>
  );
};

export default Edit;



