import React from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaInstagram, FaGithub, FaLinkedin } from "react-icons/fa";

const ContactPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white flex items-center justify-center p-6">
      
      <div className="w-full max-w-6xl grid md:grid-cols-2 bg-white/10 backdrop-blur-lg rounded-3xl overflow-hidden shadow-2xl border border-white/20">

        {/* Left Section */}
        <div className="p-10 flex flex-col justify-center bg-gradient-to-br from-blue-600 to-purple-700">
          <h1 className="text-5xl font-bold mb-6">
            Contact Us
          </h1>

          <p className="text-lg text-gray-200 mb-8">
            Have a question or want to work together?  
            Feel free to contact us anytime.
          </p>

          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <FaPhoneAlt className="text-2xl" />
              <span className="text-lg">+91 98765 43210</span>
            </div>

            <div className="flex items-center gap-4">
              <FaEnvelope className="text-2xl" />
              <span className="text-lg">contact@example.com</span>
            </div>

            <div className="flex items-center gap-4">
              <FaMapMarkerAlt className="text-2xl" />
              <span className="text-lg">Ahmedabad, Gujarat</span>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex gap-5 mt-10">
            <a
              href="#"
              className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center hover:bg-white hover:text-black transition duration-300"
            >
              <FaInstagram size={22} />
            </a>

            <a
              href="#"
              className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center hover:bg-white hover:text-black transition duration-300"
            >
              <FaGithub size={22} />
            </a>

            <a
              href="#"
              className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center hover:bg-white hover:text-black transition duration-300"
            >
              <FaLinkedin size={22} />
            </a>
          </div>
        </div>

        {/* Right Section */}
        <div className="p-10 bg-gray-900">
          <form className="space-y-6">

            <div>
              <label className="block mb-2 text-gray-300">
                Full Name
              </label>

              <input
                type="text"
                placeholder="Enter your name"
                className="w-full p-4 rounded-xl bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block mb-2 text-gray-300">
                Email Address
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full p-4 rounded-xl bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block mb-2 text-gray-300">
                Message
              </label>

              <textarea
                rows="5"
                placeholder="Write your message..."
                className="w-full p-4 rounded-xl bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 hover:scale-105 transition duration-300 text-lg font-semibold shadow-lg"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;