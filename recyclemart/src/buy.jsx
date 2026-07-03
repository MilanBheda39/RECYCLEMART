import React, { useState } from 'react'

import Card from './card'
// bg-gradient-to-br from-gray-700 via-slate-800 to-blue-950 
//  bg-gradient-to-br from-gray-700 via-gray-800 to-black
const Buy = ({ product, search, searchstatus, setsearchstatus, icontag, seticontag }) => {
    // const products = [
    //     {
    //         id: 1,
    //         name: "iPhone 12",
    //         price: 35000,
    //         category: "mobile",
    //         img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
    //     },

    //     {
    //         id: 2,
    //         name: "Gaming Laptop",
    //         price: 50000,
    //         category: "laptop",
    //         img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853"
    //     },

    //     {
    //         id: 3,
    //         name: "Wooden Chair",
    //         price: 1200,
    //         category: "chair",
    //         img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
    //     },

    //     {
    //         id: 4,
    //         name: "Mountain Bike",
    //         price: 8000,
    //         category: "bike",
    //         img: "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8"
    //     },

    //     {
    //         id: 5,
    //         name: "Study Table",
    //         price: 2500,
    //         category: "table",
    //         img: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd"
    //     }
    //     ,
    //     {
    //         id: 6,
    //         name: "iPhone 12",
    //         price: 35000,
    //         category: "mobile",
    //         img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
    //     },

    //     {
    //         id: 7,
    //         name: "Samsung Galaxy S21",
    //         price: 28000,
    //         category: "mobile",
    //         img: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5"
    //     },

    //     {
    //         id: 8,
    //         name: "OnePlus 11",
    //         price: 42000,
    //         category: "mobile",
    //         img: "https://images.unsplash.com/photo-1580910051074-3eb694886505"
    //     },

    //     {
    //         id: 9,
    //         name: "Gaming Laptop",
    //         price: 50000,
    //         category: "laptop",
    //         img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853"
    //     },

    //     {
    //         id: 10,
    //         name: "MacBook Air",
    //         price: 75000,
    //         category: "laptop",
    //         img: "https://images.unsplash.com/photo-1517336714739-489689fd1ca8"
    //     },

    //     {
    //         id: 11,
    //         name: "Dell Inspiron",
    //         price: 42000,
    //         category: "laptop",
    //         img: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2"
    //     },

    //     {
    //         id: 12,
    //         name: "Wooden Chair",
    //         price: 1200,
    //         category: "chair",
    //         img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
    //     },

    //     {
    //         id: 13,
    //         name: "Office Chair",
    //         price: 3500,
    //         category: "chair",
    //         img: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8"
    //     },

    //     {
    //         id: 14,
    //         name: "Plastic Chair",
    //         price: 800,
    //         category: "chair",
    //         img: "https://images.unsplash.com/photo-1579656381226-5fc0f0100c3b"
    //     }


    // ]
    const [selectedCategory, setSelectedCategory] = useState("all")



    const filteredproducts = selectedCategory === "all" ? product : product.filter((item) => item.category === selectedCategory)
    const searchproducts = product.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
    )
    return (
        <div   className='w-full bg-cover' style={{
    backgroundImage:
      "url('https://i.pinimg.com/736x/ab/6f/29/ab6f29b3945deb88d2e7f1188e4d7016.jpg')"
  }} >
            <div className='bg-transparent h-25 w-full  gap-3 justify-center  p-10 rounded-1xl  flex items-center'>
                <button className="bg-cyan-500 text-black  py-1 px-3 flex items-center rounded-lg   hover:bg-gray-100 transition"
                    onClick={() => {
                        setSelectedCategory("all")


                    }}>
                    All
                </button>
                <button className="bg-cyan-500 text-black  py-1 px-3  flex items-center rounded-lg  border border-black hover:bg-gray-100 transition"
                    onClick={() => {
                        setSelectedCategory("laptop")


                    }}>
                    Laptop
                </button>
                <button className="bg-cyan-500 text-black py-1 px-3 flex items-center rounded-lg  border border-black hover:bg-gray-100 transition"
                    onClick={() => {
                        setSelectedCategory("chair")


                    }}>

                    Chairs
                </button>
                <button className="bg-cyan-500 text-black py-1 px-3 flex items-center rounded-lg  border border-black hover:bg-gray-100 transition"
                    onClick={() => {
                        setSelectedCategory("mobile")

                    }}>
                    Mobile
                </button>
                <button className="bg-cyan-500 text-black py-1 px-3 flex items-center rounded-lg  border border-black hover:bg-gray-100 transition"
                    onClick={() => {
                        setSelectedCategory("bike")


                    }}>
                    Bike
                </button>
                <button className="bg-cyan-500 text-black py-1 px-3 flex items-center rounded-lg  border border-black hover:bg-gray-100 transition"
                    onClick={() => {
                        setSelectedCategory("table")

                    }}>
                    Table
                </button>
                <button className="bg-cyan-500 text-black py-1 px-3 flex items-center rounded-lg  border border-black hover:bg-gray-100 transition"
                    onClick={() => {
                        setSelectedCategory("fashion")

                    }}>
                    Fashion
                </button>
                <button className="bg-cyan-500 text-black py-1 px-3 flex items-center rounded-lg  border border-black hover:bg-gray-100 transition"
                    onClick={() => {
                        setSelectedCategory("furniture")

                    }}>
                    Furniture
                </button>
                <button className="bg-cyan-500 text-black py-1 px-3 flex items-center rounded-lg  border border-black hover:bg-gray-100 transition"
                    onClick={() => {
                        setSelectedCategory("appliances")

                    }}>
                    Appliances
                </button>

            </div>
            <div className=' min-h-screen px-5 py-10 gap-7 justify-center bg-transparent  flex-wrap items-center flex'>

                {icontag &&

                    searchstatus
                    ?
                    searchproducts.map((item) => (
                        <Card
                            id={item.id}
                            img={item.img}
                            name={item.name}
                            price={item.price}


                        />
                    ))
                    :
                    filteredproducts.map((item) => (
                        <Card
                            id={item.id}
                            img={item.img}
                            name={item.name}
                            price={item.price}


                        />
                    ))
                }

            </div>
        </div>
    )
}

export default Buy
