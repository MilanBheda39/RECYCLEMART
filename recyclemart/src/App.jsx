import React, { useState } from 'react'
import Navbar from './navabar'

import { Routes } from "react-router-dom"
import { Route } from 'react-router-dom'
import Home from './home.jsx'
import Buy from './buy.jsx'
import Productdetail from './productdetail.jsx'
import Cars from './cars.jsx'
import Carproductdetail from './carproductdetail.jsx'
import Sell from './sell.jsx'
import Bike from './bike.jsx'
import Bikeproductdetail from './bikeproductdetaill.jsx'

import bikeproductdetail from './bikeproductdetaill.jsx'
import ContactPage from './contact.jsx'





const App = () => {


  const [products, setproducts] = useState([
    {
      id: 1,
      name: "iPhone 12",
      price: 35000,
      category: "mobile",
      img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
    },

    {
      id: 2,
      name: "Gaming Laptop",
      price: 50000,
      category: "laptop",
      img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853"
    },

    {
      id: 3,
      name: "Wooden Chair",
      price: 1200,
      category: "chair",
      img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
    },

    {
      id: 4,
      name: "Mountain Bike",
      price: 8000,
      category: "bike",
      img: "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8"
    },

    {
      id: 5,
      name: "Study Table",
      price: 2500,
      category: "table",
      img: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd"
    }
    ,
    {
      id: 6,
      name: "iPhone 12",
      price: 35000,
      category: "mobile",
      img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
    },

    {
      id: 7,
      name: "Samsung Galaxy S21",
      price: 28000,
      category: "mobile",
      img: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5"
    },

    {
      id: 8,
      name: "OnePlus 11",
      price: 42000,
      category: "mobile",
      img: "https://images.unsplash.com/photo-1580910051074-3eb694886505"
    },

    {
      id: 9,
      name: "Gaming Laptop",
      price: 50000,
      category: "laptop",
      img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853"
    },

    {
      id: 10,
      name: "MacBook Air",
      price: 75000,
      category: "laptop",
      img: "https://i.pinimg.com/1200x/e9/42/fe/e942fe002d613cb40e1d99f31d94e054.jpg"
    },

    {
      id: 11,
      name: "Dell Inspiron",
      price: 42000,
      category: "laptop",
      img: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2"
    },

    {
      id: 12,
      name: "Wooden Chair",
      price: 1200,
      category: "chair",
      img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
    },

    {
      id: 13,
      name: "Office Chair",
      price: 3500,
      category: "chair",
      img: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8"
    },

    {
      id: 14,
      name: "Plastic Chair",
      price: 800,
      category: "chair",
      img: "https://images.unsplash.com/photo-1579656381226-5fc0f0100c3b"
    }
    , {
      id: 15,
      name: "Canon DSLR Camera",
      price: 38000,
      category: "electronics",
      img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32"
    },

    {
      id: 16,
      name: "HP Pavilion Laptop",
      price: 62000,
      category: "laptop",
      img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853"
    },

    {
      id: 17,
      name: "Nike Running Shoes",
      price: 4500,
      category: "fashion",
      img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
    },

    {
      id: 18,
      name: "Wooden Bed",
      price: 12000,
      category: "furniture",
      img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
    },

    {
      id: 19,
      name: "Samsung Smart TV",
      price: 28000,
      category: "electronics",
      img: "https://images.unsplash.com/photo-1593784991095-a205069470b6"
    },

    {
      id: 20,
      name: "Gaming Chair",
      price: 8500,
      category: "chair",
      img: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8"
    },

    {
      id: 21,
      name: "Yamaha Bike",
      price: 95000,
      category: "bike",
      img: "https://images.unsplash.com/photo-1558981806-ec527fa84c39"
    },

    {
      id: 22,
      name: "iPad Air",
      price: 42000,
      category: "mobile",
      img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0"
    },

    {
      id: 23,
      name: "Study Lamp",
      price: 1200,
      category: "electronics",
      img: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c"
    },

    {
      id: 24,
      name: "LG Refrigerator",
      price: 22000,
      category: "appliances",
      img: "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30"
    },

    {
      id: 25,
      name: "Washing Machine",
      price: 17000,
      category: "appliances",
      img: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1"
    },

    {
      id: 26,
      name: "Office Table",
      price: 6500,
      category: "table",
      img: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd"
    },

    {
      id: 27,
      name: "Air Conditioner",
      price: 32000,
      category: "electronics",
      img: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304"
    },

    {
      id: 28,
      name: "Bluetooth Speaker",
      price: 2500,
      category: "electronics",
      img: "https://images.unsplash.com/photo-1589003077984-894e133dabab"
    },

    {
      id: 29,
      name: "Mountain Cycle",
      price: 14000,
      category: "bike",
      img: "https://images.unsplash.com/photo-1485965120184-e220f721d03e"
    },

    {
      id: 30,
      name: "Realme Phone",
      price: 18000,
      category: "mobile",
      img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
    },

    {
      id: 31,
      name: "Dell Monitor",
      price: 11000,
      category: "electronics",
      img: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf"
    },

    {
      id: 32,
      name: "Sofa Set",
      price: 26000,
      category: "furniture",
      img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
    },

    {
      id: 33,
      name: "Apple Watch",
      price: 29000,
      category: "electronics",
      img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30"
    },

    {
      id: 34,
      name: "Microwave Oven",
      price: 9000,
      category: "appliances",
      img: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078"
    }

  ])
  const [search, setSearch] = useState("")
  const [searchstatus, setsearchstatus] = useState()
  const [icontag, seticontag] = useState(false)

  const cars = [

    {
      id: 1,
      name: "BMW M4",
      price: 4500000,
      category: "cars",
      img: "https://images.unsplash.com/photo-1555215695-3004980ad54e"
    },

    {
      id: 2,
      name: "Audi R8",
      price: 8000000,
      category: "cars",
      img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70"
    },

    {
      id: 3,
      name: "Mercedes AMG",
      price: 7200000,
      category: "cars",
      img: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7"
    },

    {
      id: 4,
      name: "Lamborghini Huracan",
      price: 35000000,
      category: "cars",
      img: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b"
    },

    {
      id: 5,
      name: "Porsche 911",
      price: 18000000,
      category: "cars",
      img: "https://images.unsplash.com/photo-1502161254066-6c74afbf07aa"
    },

    {
      id: 6,
      name: "Tesla Model S",
      price: 9500000,
      category: "cars",
      img: "https://images.unsplash.com/photo-1560958089-b8a1929cea89"
    }

  ]
   const bikes = [{
        id: 1,
        name: "Kawasaki Ninja ZX-10R",
        price: 1700000,
        category: "bikes",
        img: "https://images.unsplash.com/photo-1558981806-ec527fa84c39"
    },

    {
        id: 2,
        name: "Yamaha R1",
        price: 2000000,
        category: "bikes",
        img: "https://images.unsplash.com/photo-1517846693594-1567da72af75"
    },

    {
        id: 3,
        name: "Ducati Panigale V4",
        price: 2800000,
        category: "bikes",
        img: "https://images.unsplash.com/photo-1529429617124-aee711a5ac1c"
    },

    {
        id: 4,
        name: "BMW S1000RR",
        price: 2300000,
        category: "bikes",
        img: "https://images.unsplash.com/photo-1502741338009-cac2772e18bc"
    },

    {
        id: 5,
        name: "Suzuki Hayabusa",
        price: 1800000,
        category: "bikes",
        img: "https://images.unsplash.com/photo-1519750157634-b6d493a0f77c"
    },

    {
        id: 6,
        name: "KTM Duke 390",
        price: 350000,
        category: "bikes",
        img: "https://images.unsplash.com/photo-1529421306624-54f5b3f2b1e3"
    },

    {
        id: 7,
        name: "Royal Enfield Classic 350",
        price: 220000,
        category: "bikes",
        img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
    },

    {
        id: 8,
        name: "Harley Davidson Iron 883",
        price: 1200000,
        category: "bikes",
        img: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d"
    }]
  return (
    <div className="bg-gradient-to-b from-[#385392] via-[#318048] to-[#052e16]">
      <Navbar search={search} setSearch={setSearch} searchstatus={searchstatus} setsearchstatus={setsearchstatus} icontag={icontag} seticontag={seticontag} />




      <div className='  mx-auto '>

        <Routes>
          <Route path='/' element={<Home />} />

          <Route path='/sell' element={<Sell
            products={products}
            setproducts={setproducts}
          />} />


          <Route path='/browse' element={<Buy product={products} search={search} searchstatus={searchstatus} setsearchstatus={setsearchstatus} icontag={icontag} seticontag={seticontag} />} />
          <Route path='/car' element={<Cars />} />
          <Route path='/bike' element={<Bike />} />
          <Route path='/contact' element={<ContactPage />} />

          <Route path='/browse/:id' element={<Productdetail product={products} />} />
          <Route path='/car/:id' element={<Carproductdetail product={cars} />} />
          <Route path='/bike/:id' element={<Bikeproductdetail product={bikes} />} />

        </Routes>

      </div>
    </div>
  )
}

export default App
