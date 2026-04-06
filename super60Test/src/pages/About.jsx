import React from 'react'

function About() {
  return (
    <div className="bg-gray-50 text-gray-800">
      
      <section className="bg-gray-900 text-white py-12 sm:py-16 md:py-20 px-4 text-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
          About Our Company
        </h1>
        <p className="max-w-xl sm:max-w-2xl mx-auto text-gray-300 text-sm sm:text-base">
          We create modern, scalable and user-friendly web applications using
          the latest technologies.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 grid md:grid-cols-2 gap-8 md:gap-12 items-center">
        
        <div className="w-full">
          <img
            src="https://picsum.photos/600/400?random=3"
            alt="team"
            className="rounded-xl shadow-lg w-full h-auto object-cover"
          />
        </div>

        <div>
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            Who We Are
          </h2>
          <p className="text-gray-600 mb-4 text-sm sm:text-base">
            We are a passionate team of developers and designers focused on
            building high-quality digital products. Our mission is to help
            businesses grow with powerful and scalable solutions.
          </p>
          <p className="text-gray-600 text-sm sm:text-base">
            From startups to enterprises, we deliver modern UI/UX and robust
            backend systems.
          </p>
        </div>

      </section>

      <section className="bg-white py-12 sm:py-16 px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-10">
          Why Choose Us
        </h2>

        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          
          <div className="bg-gray-50 p-5 sm:p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-lg sm:text-xl font-semibold mb-2">Fast</h3>
            <p className="text-gray-600 text-sm sm:text-base">
              Optimized performance for fast loading and smooth experience.
            </p>
          </div>

          <div className="bg-gray-50 p-5 sm:p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-lg sm:text-xl font-semibold mb-2">Modern Design</h3>
            <p className="text-gray-600 text-sm sm:text-base">
              Clean and user-friendly interfaces with modern aesthetics.
            </p>
          </div>

          <div className="bg-gray-50 p-5 sm:p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-lg sm:text-xl font-semibold mb-2"> Secure</h3>
            <p className="text-gray-600 text-sm sm:text-base">
              Best practices to ensure your data stays safe and protected.
            </p>
          </div>

        </div>
      </section>

      <section className="bg-gray-900 text-white py-12 sm:py-16 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6 text-center">
          
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold">100+</h3>
            <p className="text-gray-400 text-sm">Projects</p>
          </div>

          <div>
            <h3 className="text-2xl sm:text-3xl font-bold">50+</h3>
            <p className="text-gray-400 text-sm">Clients</p>
          </div>

          <div>
            <h3 className="text-2xl sm:text-3xl font-bold">5+</h3>
            <p className="text-gray-400 text-sm">Years</p>
          </div>

          <div>
            <h3 className="text-2xl sm:text-3xl font-bold">24/7</h3>
            <p className="text-gray-400 text-sm">Support</p>
          </div>

        </div>
      </section>

    </div>
  )
}

export default About