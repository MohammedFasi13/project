import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ProductContext } from "../Utility/Context";

const Edit = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [products, setproducts] = useContext(ProductContext);

  const [title, settitle] = useState("");
  const [price, setprice] = useState("");
  const [category, setcategory] = useState("");
  const [image, setimage] = useState("");
  const [description, setdescription] = useState("");

  /* 🔹 Load product data */
  useEffect(() => {
    if (products.length) {
      const product = products.find((p) => p.id == id);
      if (product) {
        settitle(product.title);
        setprice(product.price);
        setcategory(product.category);
        setimage(product.image);
        setdescription(product.description);
      }
    }
  }, [products, id]);

  /* 🔹 Update handler */
  const UpdateHandler = (e) => {
    e.preventDefault();

    const updatedProducts = products.map((p) =>
      p.id == id
        ? { ...p, title, price, category, image, description }
        : p
    );

    setproducts(updatedProducts);
    localStorage.setItem("products", JSON.stringify(updatedProducts));
    navigate(`/details/${id}`);
  };

  return (
    <form
      onSubmit={UpdateHandler}
      className="w-[50%] m-auto mt-20 flex flex-col gap-4"
    >
      <input
        value={title}
        onChange={(e) => settitle(e.target.value)}
        className="border p-2"
        placeholder="Title"
      />

      <input
        value={price}
        onChange={(e) => setprice(e.target.value)}
        className="border p-2"
        placeholder="Price"
      />

      <input
        value={category}
        onChange={(e) => setcategory(e.target.value)}
        className="border p-2"
        placeholder="Category"
      />

      <input
        value={image}
        onChange={(e) => setimage(e.target.value)}
        className="border p-2"
        placeholder="Image URL"
      />

      <textarea
        value={description}
        onChange={(e) => setdescription(e.target.value)}
        className="border p-2"
        placeholder="Description"
      />

      <button className="bg-blue-500 text-white py-2">
        Update Product
      </button>
    </form>
  );
};

export default Edit;
