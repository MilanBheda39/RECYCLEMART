import React from 'react'
import Smallcard from './assets/smallcard'

import {
  FaCar,
  FaMotorcycle,
  FaLaptop,
  FaBicycle,
  FaMobileAlt,

  FaTshirt,
  FaCouch,
  FaBlender
} from "react-icons/fa"



const home = () => {
  const categories = [

    {
      id: 1,
      name: "Cars",
      img: <FaCar className="text-6xl text-blue-500" />,
      category: "car"
    },

    {
      id: 2,
      name: "Bikes",
      img: <FaMotorcycle className="text-6xl text-red-500" />,
      category: "bike"
    },

    {
      id: 3,
      name: "Mobiles",
      img: <FaMobileAlt className="text-6xl text-purple-500" />,
      category: "mobiles"
    },

    {
      id: 4,
      name: "Laptops",
      img: <FaLaptop className="text-6xl text-green-500" />,
      category: "laptops"
    },
    {
      id: 5,
      name: "Cycles",
      img: <FaBicycle className="text-6xl text-yellow-500" />,
      category: "cycles"
    }
    ,

    {
      id: 7,
      name: "Fashion",
      img: <FaTshirt className="text-6xl text-pink-500" />,
      category: "fashion"
    },
    {
      id: 8,
      name: "Furniture",
      img: <FaCouch className="text-6xl text-yellow-600" />,
      category: "furniture"
    },
    {
      id: 9,
      name: "Appliances",
      img: <FaBlender className="text-6xl text-green-500" />,
      category: "appliances"
    }
  ]
  return (
    <div className='  w-full  mx-auto flex  flex-col items-center bg-cover gap-40  'style={{
        backgroundImage:
          "url('https://i.pinimg.com/1200x/6e/42/75/6e42753c41e73fa9a4e94a7e57554d74.jpg')"
      }}>


      <div className='bg-transparent h-[600px] w-full flex justify-center    bg-cover bg-center  flex-col gap-10 items-center' >
        <h1 className="text-8xl font-extrabold bg-gradient-to-r from-yellow-200 via-amber-400 to-yellow-500 bg-clip-text text-transparent animate-pulse">Welcome !  To Recyclemart</h1>
        <p className="bg-gradient-to-r from-green-400 via-cyan-400 to-blue-500 bg-clip-text  text-xl text-center max-w-4xl leading-10 mt-8 font-extrabold text-transparent">
          'Recycle Mart is a smart marketplace where people can buy and sell
          high-quality second-hand products easily.'
        </p>
      </div>


      <div className='bg-cover w-full flex justify-center ' >
        <h1 style={{ fontFamily: "Audiowide" }} className="text-7xl text-white animate-pulse drop-shadow-[0_0_20px_white]">Start Buying</h1>
      </div>



      <div className='flex flex-wrap  gap-16 justify-center  bg-cover  justify-items-start h-screen px-40' >

        {
          categories.map((item) => (


            <Smallcard img={item.img} name={item.name} category={item.category} />
          ))
        }
      </div>


    </div>
  )
}

export default home
