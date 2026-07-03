import React from 'react'
import { Link } from 'react-router-dom'
import card from './card'
import Carcard from './carcard'




const cars = () => {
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
    return (
        <div className='flex flex-row justify-start  bg-cover   p-20 gap-6 flex-wrap' style={{
            backgroundImage:
                "url('https://i.pinimg.com/1200x/4e/61/e5/4e61e5da8bd85d3c6b7d10f0cc71ec73.jpg')"
        }} >



            {
                cars.map((item) => (
                    <Link key={item.id} to={`/car/${item.id}`}>



                        <Carcard img={item.img} name={item.name} price={item.price} category={item.category} />


                    </Link>
                ))
            }

        </div >


    )
}

export default cars
