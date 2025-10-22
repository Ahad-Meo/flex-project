import axios from 'axios'
import { Spin } from 'antd';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function Products({addcart}) {
  const [products, setproduct] = useState([]);
  const [loading, setloading] = useState(false);



  
  const getall = () => {
    axios
      .get("https://68b91dd7b7154050432a0863.mockapi.io/flexProducts")
      .then((response) => {
        setproduct(response.data);
      })
      .catch((error) => {
        console.error("Error fetching products:", error);
      });
  };

  const handelete = (id) => {
    setloading(true);
    axios
      .delete(`https://68b91dd7b7154050432a0863.mockapi.io/flexProducts/${id}`)
      .then(() => {
        getall();
      })
      .finally(() => setloading(false));
  };

  useEffect(() => {
    getall();
  }, []);

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 p-6">
        <div className="text-center mb-10">{loading && <Spin />}</div>

        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-lg shadow-md p-4 border-2 border-gray-400 flex flex-col items-center relative group"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-40 object-cover mb-4 rounded"
            />
            <h2 className="text-lg font-semibold mb-2">{product.name}</h2>
            <p className="text-gray-700 mb-1">Price: ${product.price}</p>

            {/* Rating stars */}
            <div className="flex gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <span
                  key={i}
                  style={{ color: "#FFC107", fontSize: "20px" }}
                >
                  {i < product.rating ? "★" : "☆"}
                </span>
              ))}
            </div>

            {/* Hidden icons - slide up on hover */}
        <div className="absolute bottom-0 left-0 w-full flex justify-center items-center gap-2 text-white p-4 rounded-bl-md rounded-br-md bg-yellow-500 opacity-0 group-hover:opacity-100 transition-all duration-300">
           <button
    className="hover:text-gray-950"
    onClick={() => addcart(product)}
  >
    Add  </button>|
  <button
    className="hover:text-gray-950"
    onClick={() => handelete(product.id)}
  >
    Delete
  </button>
  |
  <Link to={`/store/edit/${product.id}`} className="hover:text-gray-950">
    Edit
  </Link>
</div>

          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
