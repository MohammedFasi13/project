import React, { useContext, useState } from 'react'
import { ProductContext } from '../Utility/Context';
import { nanoid } from 'nanoid';
import { useNavigate } from 'react-router-dom';

const Create = () => {
  const navigate = useNavigate()
  const [products ,setproducts] = useContext(ProductContext);
  const [title, settitle] = useState("");
  const [image, setimage] = useState("");
  const [category, setcategory] = useState("");
  const [price, setprice] = useState("");
  const [description, setdescription] = useState("");

  const AddProductHandler = (e) => {
    e.preventDefault();

    if (
      title.trim().length < 5 ||
      image.trim().length < 5 ||
      category.trim().length < 5 ||
      price.trim().length < 1 ||
      description.trim().length < 5
    ) {
        alert("every field has atleast 4 characters");
        return;
      }

    const product = {
      id : nanoid(),
      title,
      image,
      category,
      price,
      description,
    };
    setproducts([...products, product]);
    localStorage.setItem(
      "products",
      JSON.stringify([...products, product])
    );
    navigate("/")
  };


  return (
    <form onSubmit={AddProductHandler} className='flex flex-col items-center p-[5%] w-screen h-screen'>
      <h1 className='w-1/2 text-2xl mb-5 '>Add New Product</h1>
      <input type="url"
        placeholder='Image Link'
        className='text-1xl bg-zinc-100 rounded p-2 w-1/2 mb-3'
        onChange={(e) => setimage(e.target.value)}
        value={image}
      />
      <input type="text"
        placeholder='Title'
        className='text-1xl bg-zinc-100 rounded p-2 w-1/2 mb-3'
        onChange={(e) => settitle(e.target.value)}
        value={title}
      />

      <div className='w-1/2 flex justify-between'>
        <input type="text"
          placeholder='Category'
          className='text-1xl bg-zinc-100 rounded p-2 w-[48%] mb-3  '
          onChange={(e) => setcategory(e.target.value)}
          value={category}
        />
        <input type="number"
          placeholder='Price'
          className='text-1xl bg-zinc-100 rounded p-2 w-[48%] mb-3'
          onChange={(e) => setprice(e.target.value)}
          value={price}
        />
      </div>
      <textarea
        onChange={(e) => setdescription(e.target.value)}
        placeholder='Enter Product Description'
        value={description}
        className='text-1xl bg-zinc-100 rounded p-2 w-1/2 mb-3'
        rows="10">
      </textarea>

      <div className='w-1/2'>
        <button className='self-start py-2 px-5 mb-3 border border-blue-200 rounded-md text-blue-300' >Add New Product</button>
      </div>
    </form>
  )
}

export default Create