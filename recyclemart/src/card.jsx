import React from 'react'
import { Link } from 'react-router-dom'


const card = (props) => {

    return (

        <div className="bg-gray-300 rounded-xl shadow-md overflow-hidden hover:shadow-xl transition w-64">

            {/* Product Image */}

            <img
                src={props.img}
                alt="product"
                className="w-full h-44  rounded-xl object-cover"
            />
            <span className='bg-amber-400  font-bold rounded-b-full  mt-1.5  p-2 ml-28'>

                {props.id}
            </span>

            {/* Product Details */}
            <div className="p-4 flex flex-col">

                <h2 className="text-xl font-bold text-gray-700">
                    {props.name}
                </h2>

                <p className="text-blue-600 text-lg font-semibold mt-1">
                    {props.price}
                </p>

                <p className="text-black font-bold text-sm mt-2">
                    Ahmedabad, Gujarat
                </p>

                {/* Button */}

                <Link to={`/browse/${props.id}`}
                    className="mt-4 w-full bg-white flex justify-center text-black border border-black  py-2 rounded-lg hover:bg-gray-100 transition">
                    View Details
                </Link>

            </div>

        </div>
    )
}

export default card
