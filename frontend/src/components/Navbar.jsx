import React from 'react'

const Navbar = () => {
  return (
    <nav className="bg-medical-dark text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
              <span className="text-medical-dark font-bold text-lg">♥</span>
            </div>
            <h1 className="text-xl font-bold">HeartCare AI</h1>
          </div>
          <div className="hidden md:flex space-x-6">
            <a href="#" className="hover:text-medical-light transition duration-300">Home</a>
            <a href="#" className="hover:text-medical-light transition duration-300">About</a>
            <a href="#" className="hover:text-medical-light transition duration-300">Contact</a>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
