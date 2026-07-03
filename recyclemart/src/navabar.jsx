import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaSearch} from "react-icons/fa"



const Navbar = ({ search, setSearch, searchstatus, setsearchstatus, icontag, seticontag }) => {

    const [loginpage, setloginpage] = useState(false)
    const navigate = useNavigate()
    return (
        <div className="flex justify-between items-center px-6 py-3 bg-gradient-to-r from-gray-700 via-gray-900 to-gray-700 
text-white shadow-1xl ">

            {/* Logo */}
            <div className="flex justify-between items-center gap-5">
                <img
                    className="h-18 w-18 object-cover hover:scale-110 rounded-full hover:rotate-180 
        transition duration-700 animate-[spin_8s_linear_infinite]"
                    src="https://i.pinimg.com/736x/fa/8d/08/fa8d08e9d813b904f696436113ae7299.jpg"
                    alt="logo"
                />
                <h1 className="text-3xl font-bold tracking-wide animate-pulse 
 from-green-400 via-blue-500 to-purple-500 bg-gradient-to-r
text-transparent
bg-clip-text ">
                    Recycle Mart
                </h1>
            </div>

            {/* Navigation Links */}

            <div className="flex justify-between items-center px-6 py-3 gap-4">

                <div className="flex gap-6 text-lg">

                    <Link to="/" className='
bg-gradient-to-r from-green-500 to-emerald-700
hover:from-green-600 hover:to-emerald-800
text-white
px-6 py-2
rounded-xl
font-semibold
shadow-lg
hover:scale-105
transition duration-300
'>
                        Home
                    </Link>

                    <Link to="/browse"

                        className='
bg-gradient-to-r from-green-500 to-emerald-700
hover:from-green-600 hover:to-emerald-800
text-white
px-6 py-2
rounded-xl
font-semibold
shadow-lg
hover:scale-105
transition duration-300
'>Buy</Link>
                    <Link to="/sell"


                        className='
bg-gradient-to-r from-green-500 to-emerald-700
hover:from-green-600 hover:to-emerald-800
text-white
px-6 py-2
rounded-xl
font-semibold
shadow-lg
hover:scale-105
transition duration-300
'>Sell</Link>
 <Link to="/contact"


                        className='
bg-gradient-to-r from-green-500 to-emerald-700
hover:from-green-600 hover:to-emerald-800
text-white
px-6 py-2
rounded-xl
font-semibold
shadow-lg
hover:scale-105
transition duration-300
'>Contact</Link>
                </div>


                {/* //// serach bar is here  */}
                <div className="flex items-center gap-1">
                    <input
                        type="text"
                        placeholder="Search products..."
                        className="border  px-3 py-2 bg-gray-700   rounded-lg"
                        onChange={(e) => {
                            setSearch(e.target.value)
                            if (e.target.value === "") {
                                setsearchstatus(false)
                            }
                            else {
                                setsearchstatus(true)
                            }
                        }}
                    />

                    <button className="bg-gray-700 text-white px-4 py-2 rounded-lg active:scale-95 h-10">
                        <FaSearch className="text-white bg-gray-700 active:scale-95  text-2xl" 
                        onClick={()=>{
                            seticontag(true)
                            navigate("/browse")
                        }}/>
                    </button>
                </div>

                {/* Login Button */}
                <button
                    className='
bg-gradient-to-r from-green-500 to-emerald-700
hover:from-green-600 hover:to-emerald-800
text-white
px-6 py-2
rounded-xl
font-semibold
shadow-lg
hover:scale-105
transition duration-300
'
                    onClick={() => {
                        setloginpage(true)
                    }}>
                    Login
                </button>







                {loginpage && <div className='fixed inset-0 backdrop-blur-sm bg-black/50 z-50 flex justify-center items-center'>

                    <div className='bg-gradient-to-br from-gray-900 to-gray-800 
    w-[420px] p-10 rounded-3xl shadow-2xl border border-gray-700'>

                        <button
                            onClick={() => { setloginpage(false) }}
                            className="absolute top-2  font-bold  right-4 text-3xl"
                        >
                            ×
                        </button>

                        {/* Logo */}
                        <div className='flex justify-center'>

                            <h1 className="text-2xl font-extraboldbold   tracking-wide animate-pulse 
 from-green-400 via-red-800 to-purple-800 bg-gradient-to-r
text-transparent
bg-clip-text ">Login</h1>

                        </div>

                        {/* Heading */}
                        <h1 className='text-4xl font-bold text-center mt-5 
        bg-gradient-to-r from-green-400 to-emerald-600 
        bg-clip-text text-transparent'>

                            Welcome Back

                        </h1>

                        <p className='text-center text-gray-400 mt-2'>
                            Login to Recycle Mart
                        </p>

                        {/* Inputs */}
                        <div className='mt-8 flex flex-col gap-5'>

                            <input
                                type="text"
                                placeholder='Enter username'
                                className='bg-gray-800 border border-gray-600 
                text-white p-4 rounded-xl outline-none
                focus:border-green-500 transition'
                            />

                            <input
                                type="email"
                                placeholder='Enter email'
                                className='bg-gray-800 border border-gray-600 
                text-white p-4 rounded-xl outline-none
                focus:border-green-500 transition'
                            />

                            <input
                                type="password"
                                placeholder='Enter password'
                                className='bg-gray-800 border border-gray-600 
                text-white p-4 rounded-xl outline-none
                focus:border-green-500 transition'
                            />

                        </div>

                        {/* Button */}
                        <button className='w-full mt-8 
        bg-gradient-to-r from-green-500 to-emerald-700
        hover:from-green-600 hover:to-emerald-800
        text-white font-bold py-4 rounded-xl
        shadow-lg hover:scale-105 transition duration-300'>

                            Login

                        </button>

                        {/* Footer */}
                        <p className='text-center text-gray-400 mt-6 text-sm'>
                            Don’t have an account?
                            <span className='text-green-400 cursor-pointer ml-1'>
                                Sign Up
                            </span>
                        </p>

                    </div>

                </div>
                }

            </div>


        </div>
    )
}

export default Navbar