import React, { useContext, useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom';
import axios from '../Utility/axios';
import Loading from './Loading';
import { ProductContext } from '../Utility/Context';


const Details = () => {
  const navigate = useNavigate()
  const [products, setproducts] = useContext(ProductContext);
  const [product, setproduct] = useState(null);
  const { id } = useParams();

  // const getsingleproduct = async () => {
  //   try {
  //     const { data } = await axios.get(`/products/${id}`);
  //     setproduct(data);
  //   }
  //   catch (error) {
  //     console.log(error);
  //   }
  // };

  useEffect(() => {
    if (products.length) {
      setproduct(products.find((p) => p.id == id));
    }
  }, [products, id]);

  const ProductDeleteHandler = ()=>{
    const FilterProducts = products.filter((p) => p.id !== id);
    setproducts(FilterProducts);
    localStorage.setItem("products",JSON.stringify(FilterProducts));
    navigate("/");
  };


  return product ? (
    <div className='flex items-center w-[70%] h-full m-auto  p-[10%] '>

      <img className='mr-5 object-contain h-[80%] w-[50%]'
        src={`${product.image}`} alt="" />

      <div className='content w-[50%]'>
        <h1 className='text-3xl font-semibold'>{product.title}</h1>
        <h3 className='text-zinc-400 my-5'>{product.category}</h3>
        <h2 className='text-red-300 mb-3'>$ {product.price}</h2>
        <p className='mb-5'>{product.description}</p>
        <Link
          to={`/edit/${product.id}`}
          className="py-2 px-5 mb-3 border border-blue-200 rounded text-blue-300 mr-5"
        >
          Edit
        </Link>

        <button onClick={() => ProductDeleteHandler(product.id)} className=' py-2 px-5 mb-3 border border-red-300 rounded text-red-300'>Delete</button>
      </div>

    </div>
  ) : <Loading />
};

export default Details