import React from 'react'
import { Link } from 'react-router-dom'
import { FaCar } from "react-icons/fa"


const smallcard = (props) => {
    return (
        <div className='bg-gradient-to-br from-[#0f172a] via-black to-[#064e3b]
        w-40 h-50 rounded-3xl shadow-3xl p-4
        hover:scale-105 hover:rotate-1 
        transition duration-300 cursor-pointer
        border border-gray-200
        flex flex-col justify-center items-center'>
            <Link to={`/${props.category}`}
                className='flex flex-col justify-center items-center'
            >
                <div className='h-36 w-40 flex justify-center p-6 rounded-3xl'>

                   {props.img}
                </div>


                <h1 className='text-2xl font-bold mt-6 mb-5 text-white tracking-wide'>
                    {props.name}
                </h1>
            </Link>


        </div>

    )
}

export default smallcard
