import React, { useState } from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        
        
        <div className="text-xl font-bold">AATiF</div>

        
        <div className="hidden md:flex space-x-6">
          <Link to="/" className="hover:text-yellow-400">Home</Link>
          <Link to="/about" className="hover:text-yellow-400">About</Link>
          <Link to="/contact" className="hover:text-yellow-400">Contact</Link>
        </div>

        
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            ☰
          </button>
        </div>
      </div>

      
      {isOpen && (
        <div className="md:hidden bg-gray-800 px-4 pb-4 ">
          <Link 
            to="/" 
            className="block hover:text-yellow-400"
            onClick={() => setIsOpen(false)}
          >
            Home
          </Link>

          <Link 
            to="/about" 
            className="block hover:text-yellow-400"
            onClick={() => setIsOpen(false)}
          >
            About
          </Link>

          <Link 
            to="/contact" 
            className="block hover:text-yellow-400"
            onClick={() => setIsOpen(false)}
          >
            Contact
          </Link>
        </div>
      )}
    </nav>
  )
}

export default Navbar