import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import Home from '../Components/Home'
import Details from '../Components/Details'
import Create from '../Components/Create'
import Edit from "../Components/Edit";


function App() {
  const { search, pathname } = useLocation();
  console.log(search, pathname);

  return (
    <>

      <div className='h-screen w-full flex '>

        {(pathname != '/' || search.length > 0) && (
          <Link to="/" className
          ='text-zinc-300 absolute left-[17%] top-[3%]'>Home</Link>
        )}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<Create />} />
          <Route path="/details/:id" element={<Details />} />
          <Route path="/edit/:id" element={<Edit />} />

        </Routes>

      </div>
    </>
  )
}

export default App
