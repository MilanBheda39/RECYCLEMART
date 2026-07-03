
import React from 'react'
import { Link } from 'react-router-dom'
import card from './card'
import Carcard from './carcard'



const bike = () => {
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
        <div>
 <div className='flex flex-row justify-start  bg-cover   p-20 gap-6 flex-wrap' style={{
            backgroundImage:
                "url('https://i.pinimg.com/1200x/4e/61/e5/4e61e5da8bd85d3c6b7d10f0cc71ec73.jpg')"
        }} >



            {
                bikes.map((item) => (
                    <Link key={item.id} to={`/bike/${item.id}`}>



                        <Carcard img={item.img} name={item.name} price={item.price} category={item.category} />


                     </Link>
                ))
            }

        </div >

        </div>
    )
}

export default bike
