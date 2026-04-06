import React from 'react'

function Products() {
  return (
    <div className="bg-gray-50 text-gray-800">

      <section className="bg-gray-900 text-white py-12 sm:py-16 px-4 text-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
          Our Products
        </h1>
        <p className="text-gray-300 max-w-2xl mx-auto text-sm sm:text-base">
          Explore our collection of modern and high-quality products designed for performance and style.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {[1,2,3,4,5,6,7,8].map((item) => (
          <div key={item} className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden">
            
            <img
              src={`https://images.pexels.com/photos/1542495/pexels-photo-1542495.jpeg?cs=srgb&dl=agriculture-clouds-cloudy-1542495.jpg&fm=jpg`}
              alt="product"
              className="w-full h-48 object-cover"
            />

            <div className="p-4">
              <h3 className="text-lg font-semibold mb-2">Product {item}</h3>
              <p className="text-gray-600 text-sm mb-3">
                High quality product with modern design.
              </p>

              <div className="flex justify-between items-center">
                <span className="font-bold text-gray-900">$99</span>
                <button className="bg-yellow-400 px-3 py-1 rounded hover:bg-yellow-300 text-sm">
                  Buy
                </button>
              </div>
            </div>

          </div>
        ))}

      </section>

     

    </div>
  )
}

export default Products