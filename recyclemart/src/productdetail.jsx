import React from 'react'
import { SiJinja } from 'react-icons/si'
import { useParams } from 'react-router-dom'


const productdetail = (props) => {
    const {id }= useParams()
   
    


    return (

      
         <div className='min-h-3/4 bg-gradient-to-r from-gray-200 to-black  flex justify-center p-10 items-center '>

            <div className='bg-white shadow-2xl rounded-3xl overflow-hidden max-w-5xl  w-full grid md:grid-cols-2'>

                {/* Image Section */}
                <div className='bg-black flex justify-center items-center p-8'>

                    <img
                        src={props.product[id-1].img}
                        alt={props.product[id-1].name}
                        className='rounded-2xl  h-[400px] object-cover hover:scale-105 transition duration-300'
                    />

                </div>

                {/* Details Section */}
                <div className='p-10 flex bg-gray-200 flex-col justify-center'>

                    <p className='text-sm text-gray-500 uppercase tracking-widest'>
                        Recycle Mart
                    </p>

                    <h1 className='text-5xl font-bold mt-3 text-gray-800'>
                        {props.product[id-1].name}
                    </h1>

                    <h2 className='text-4xl text-green-600 font-bold mt-5'>
                        ₹ {props.product[id-1].price}
                    </h2>

                    <div className='mt-5 flex gap-3'>

                        <span className='bg-blue-300 text-blue-700 px-4 py-2 rounded-full text-sm'>
                            {props.product[id-1].category}
                        </span>

                        <span className='bg-blue-300 text-gray-700 px-4 py-2 rounded-full text-sm'>
                            Used Product
                        </span>

                    </div>

                    <p className='text-black mt-6 leading-7'>
                        High quality second-hand product available at affordable price.
                        Fully checked and ready for resale. Perfect for students,
                        professionals and daily use.
                    </p>

                    <div className='mt-8 flex gap-5'>

                        <button className='bg-black text-white px-8 py-3 rounded-xl hover:bg-gray-800 transition'>
                            Buy Now
                        </button>

                        <button className='border border-black px-8 py-3 rounded-xl hover:bg-gray-100 transition'>
                            Chat Seller
                        </button>

                    </div>

                    <div className='mt-10 border-t pt-5 text-gray-500 text-sm'>

                        <p>📍 Ahmedabad, Gujarat</p>

                        <p className='mt-2'>
                            Posted on Recycle Mart
                        </p>

                    </div>

                </div>

            </div>

        </div>

    )
}

export default productdetail
