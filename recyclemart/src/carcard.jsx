import React from 'react'

const carcard = (item) => {
  return (
   <div className="w-[280px] bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl overflow-hidden shadow-2xl hover:scale-105 hover:shadow-cyan-500/30 transition duration-500">

  {/* Image */}
  <img
    src={item.img}
    alt={item.name}
    className="w-full h-[200px] object-cover"
  />

  {/* Content */}
  <div className="p-5 flex flex-col gap-3">

    <h1 className="text-2xl font-bold text-white">
      {item.name}
    </h1>

    <p className="text-cyan-300 text-lg font-semibold">
      ₹ {item.price}
    </p>

    <p className="text-gray-300 capitalize">
      {item.category}
    </p>

    {/* Button */}
    <button
      className="
      mt-3
      bg-gradient-to-r
      from-cyan-500
      to-blue-600
      hover:from-cyan-400
      hover:to-blue-500
      text-white
      py-3
      rounded-2xl
      font-bold
      shadow-lg
      hover:scale-105
      transition duration-300
      "
    >
      View Details
    </button>

  </div>

</div>
  )
}

export default carcard
