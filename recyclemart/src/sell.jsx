import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'


const Sell = ({ products, setproducts }) => {

  const [name, setName] = useState("")
  const [price, setPrice] = useState("")
  const [category, setCategory] = useState("")
  const [img, setImg] = useState("")
  const navigate = useNavigate()
  const [imgurl, setimgurl] = useState(1)

  const handleSubmit = (e) => {
    e.preventDefault()

    const newProduct = {
      id: Date.now(),
      name,
      price,
      category,
      img
    }
    setproducts([...products, newProduct])
    console.log(newProduct)
    // console.log(products);
    navigate("/browse")


  }

  return (

    <div className="min-h-screen bg-gradient-to-br from-gray-500 via-slate-600 to-blue-950 flex items-center justify-center p-10">

      <form
        onSubmit={handleSubmit}
        className="w-[500px] bg-white/10 backdrop-blur-md border border-white/10 rounded-3xl p-8 shadow-2xl"
      >

        {/* Heading */}
        <h1 className="text-4xl font-bold text-white text-center mb-8">
          Sell Product
        </h1>

        {/* Product Name */}
        <div className="mb-5">
          <label className="text-white block mb-2">
            Product Name
          </label>

          <input
            type="text"
            placeholder="Enter product name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-white/10 text-white border border-white/20 outline-none"
          />
        </div>

        {/* Price */}
        <div className="mb-5">
          <label className="text-white block mb-2">
            Price
          </label>

          <input
            type="number"
            placeholder="Enter price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-white/10 text-white border border-white/20 outline-none"
          />
        </div>

        {/* Category */}
        <div className="mb-5">
          <label className="text-white block mb-2">
            Category
          </label>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-white/10 text-white border border-white/20 outline-none"
          >
            <option className="text-black bg-blue-200">Select Category</option>
            <option className="text-black bg-blue-200">Cars</option>
            <option className="text-black bg-blue-200">Bike</option>
            <option className="text-black bg-blue-200">Mobile</option>
            <option className="text-black bg-blue-200">Laptop</option>
            <option className="text-black bg-blue-200">Electronics</option>
            <option className="text-black bg-blue-200">appelaices</option>
            <option className="text-black bg-blue-200">Tshirt</option>
          </select>
        </div>

        {/* Image URL */}
        <div className="mb-8">
          <div className='flex flex-row items-center gap-4 justify-between'>
            <label className="text-white block mb-2">
              Image
            </label>
            <div className='font-extrabold  flex  text-amber-50  items-center text-1xl mb-3 gap-2  rounded-full '
            >

              <button type='button' className='font-extrabold text-amber-50 justify-center pb-1.5 h-8 w-8 flex items-center  text-4xl border border-amber-50  rounded-full ' onClick={
                () => {
                  setimgurl(imgurl + 1)
                }
              }>+</button>

              <button type='button' className='font-extrabold text-amber-50 p-2 rounded-3xl border-amber-50 border' onClick={() => {
                setimgurl(1)
              }}>Only 1</button>
            </div>
          </div>
          <div className='gap-2 flex flex-col'>

            {

              Array.from({ length: imgurl }).map((_, index) => (

                <input
                  type="text"
                  placeholder="Paste image URL"
                  value={img}
                  onChange={(e) => setImg(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white/10 text-white border border-white/20 outline-none"
                />
              ))
            }
          </div>
        </div>

        {/* Button */}
        <button
          type="submit"
          className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-2xl text-lg font-semibold transition"
        >
          Sell Now
        </button>

      </form>

    </div>
  )
}

export default Sell