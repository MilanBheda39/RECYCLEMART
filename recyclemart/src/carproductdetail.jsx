import React from 'react'
import { useParams } from 'react-router-dom'


const carproductdetail = (props) => {
    const { id } = useParams()
    return (
        <div className="w-full h-screen  bg-gradient-to-r from-gray-200 to-black  rounded-3xl overflow-hidden flex justify-center items-center shadow-2xl">

            <div className='h-[400px] w-[800px]  flex justify-center items-center '>

                <div className="w-[400px] h-[400px] bg-black flex rounded-3xl items-center justify-center p-4">

                    <img
                        src={props.product[id - 1].img}
                        alt="product"
                        className="rounded-3xl h-full w-full object-cover"
                    />

                </div>
                <div className="w-[400px] h-[400px] p-5 flex flex-col rounded-2xl  bg-white text-white justify-between">

                    <div>

                        <p className="text-white  font-bold uppercase tracking-widest text-sm">
                            Recycle Mart
                        </p>

                        <h1 className="text-5xl font-bold mt-3 text-gray-800">
                            {props.product[id - 1].name}
                        </h1>

                        <h2 className="text-4xl font-bold text-green-600 mt-5">
                            {props.product[id - 1].price}
                        </h2>

                        {/* Tags */}
                        <div className="flex gap-3 mt-5">

                            <div className="bg-black text-white px-4 py-2 rounded-full text-sm">
                                {props.product[id - 1].category}
                            </div>

                            <div className="bg-black text-white px-4 py-2 rounded-full text-sm">
                                Used Product
                            </div>

                        </div>

                        {/* Description */}
                        <p className="text-gray-700 mt-4 leading-8">
                            High quality second-hand product available at affordable price.
                            Fully checked and ready for resale.
                        </p>

                    </div>

                    {/* Buttons */}
                    <div className="flex gap-4 mt-4">

                        <button className="bg-black text-white px-8 py-3 active:scale-95 rounded-2xl hover:bg-gray-800 transition">
                            Buy Now
                        </button>

                        <button className="text-amber-400 bg-black px-8 py-3 rounded-2xl active:scale-95  hover:bg-gray-700 hover:text-amber-500  transition">
                            Message
                        </button>

                    </div>

                </div>
            </div>

            {/* Left Side Image */}

            {/* Right Side Content */}

        </div>
    )
}

export default carproductdetail
