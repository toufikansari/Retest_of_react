import React from 'react'

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 ">
      
      
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        
    
        <div>
          <h2 className="text-2xl font-bold text-white">MyApp</h2>
          <p className="mt-3 text-sm">
            Building modern web experiences with React and Tailwind CSS.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="/" className="hover:text-yellow-400">Home</a></li>
            <li><a href="/about" className="hover:text-yellow-400">About</a></li>
            <li><a href="/contact" className="hover:text-yellow-400">Contact</a></li>
          </ul>
        </div>

   
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Services</h3>
          <ul className="space-y-2">
            <li><span className="hover:text-yellow-400 cursor-pointer">Web Development</span></li>
            <li><span className="hover:text-yellow-400 cursor-pointer">UI/UX Design</span></li>
            <li><span className="hover:text-yellow-400 cursor-pointer">SEO Optimization</span></li>
          </ul>
        </div>

      
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Subscribe</h3>
          <p className="text-sm mb-3">Get latest updates</p>
          <div className="flex">
            <input 
              type="email" 
              placeholder="Your email" 
              className="w-full px-3 py-2 rounded-l bg-gray-800 text-white focus:outline-none"
            />
            <button className="bg-yellow-400 text-black px-4 py-2 rounded-r hover:bg-yellow-300">
              Go
            </button>
          </div>
        </div>

      </div>

      <div className="border-t border-gray-700"></div>

      
      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center">
        
        <p className="text-sm">
          © {new Date().getFullYear()} MyApp. All rights reserved.
        </p>

        
        </div>

    </footer>
  )
}

export default Footer