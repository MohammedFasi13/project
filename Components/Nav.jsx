import React, { useContext } from 'react'
import { ProductContext } from '../Utility/Context'
import { Link } from 'react-router-dom';

const Nav = () => {

  const [products] = useContext(ProductContext);

  let distinct_category =
    products.reduce((acc, cv) => [...acc, cv.category], []);
  distinct_category = [...new Set(distinct_category)];

  const color = ()=>{
    return `rgba(${(Math.random()*255).toFixed()},
    ${(Math.random()*255).toFixed()},
    ${(Math.random()*255).toFixed()},0.4)`;
  };

  return (
    <nav className='h-full w-[15%] bg-zinc-50 flex flex-col items-center py-5'>
      <a className=' py-2 px-5 mb-3 border border-blue-200 rounded-md text-blue-300' href="/create">Add New Product</a>
      <hr className='w-[80%] mb-3' />
      <h1 className='w-[80%] text-2xl mb-3'>Category Filter</h1>
      <div className='w-[80%]'>

        {distinct_category.map((c, i) => (
          <Link 
            key={i}
            to={`/?category=${c}`} 
            className='mb-3 flex items-center'
            >
            <span style={{backgroundColor: color()}} className=' w-[15px] h-[15px] mr-2 rounded-full'></span>{""}
            {c}</Link>
        ))}
      </div>
    </nav>
  );
};

export default Nav