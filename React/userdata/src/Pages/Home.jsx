import axios from "axios";
import { useEffect, useState } from "react";
import { Button } from "flowbite-react";
import { useNavigate } from "react-router-dom";

const Home = ({ setId }) => {
  const [data, setData] = useState([]);
  const [Delete, setDelete] = useState([]);
  const navigate = useNavigate();


  const fetchData = async () => {
    await axios.get(`https://6a37d166c105017aa6395755.mockapi.io/v1/users`)
      .then((res) => setData(res.data))
      .catch((error) => console.log(error));
  };
  useEffect(() => {
    fetchData();
  }, [Delete])
  //console.log(data);
  const handleEdit = (id) => {
    setId(id);
    navigate(`/edit/${id}`)

  }
  const handleDelete = async (id) => {
    await axios.delete(`https://6a37d166c105017aa6395755.mockapi.io/v1/users/${id}`)
      .then((res) => setDelete(res.data))
      .catch((error) => console.log(error));

  }
  return (

    <div className="flex flex-wrap gap-5">

      {data.map((ele) => {
        return (
          <div key={ele.id}>

            <a href="#">
              <h5 className="text-xl font-semibold tracking-tight text-black">
                {ele.productname}
              </h5>
            </a>
            <img src={ele.productimage} alt="productimg" />

            <a href="#">
              <h5 className="text-xl font-semibold tracking-tight text-black">
                {ele.productdes}
              </h5>
            </a>
            <a href="#">
              <h5 className="text-xl font-semibold tracking-tight text-black">
                {ele.productprice}
              </h5>
            </a>
            <div className="flex flex-wrap gap-2">
              <Button color="green" pill onClick={() => { handleEdit(ele.id) }}>
                EDIT
              </Button>
              <Button color="blue" pill onClick={() => { handleDelete(ele.id) }}>
                DELETE
              </Button>
            </div>
          </div>
        )
      })}
    </div>

  );
};

export default Home;