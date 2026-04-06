import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <div className="bg-gray-50 text-gray-800">
        <section className="bg-gradient-to-r from-gray-900 to-gray-800 text-white sm:py-20 px-4">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-tight">
                Build Modern Websites with Ease
              </h1>
              <p className="text-gray-300 mb-6 text-sm sm:text-base">
                We help you create fast, responsive, and beautiful web apps
                using React and Tailwind CSS.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link
                  to="/about"
                  className="bg-yellow-400 text-black px-5 py-2 sm:px-6 sm:py-3 rounded-lg font-medium hover:bg-yellow-300 transition"
                >
                  Get Started
                </Link>

                <Link
                  to="/contact"
                  className="border border-gray-400 px-5 py-2 sm:px-6 sm:py-3 rounded-lg hover:bg-gray-700 transition"
                >
                  Learn More
                </Link>
              </div>
            </div>

            <div>
              <img
                src="https://wallpapercave.com/wp/Ex9MlTC.jpg"
                alt="hero"
                className="w-full h-auto rounded-xl shadow-lg"
              />
            </div>
          </div> 
        </section>

        <section className=" sm:py-16 px-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10">
            Our Features
          </h2>

          <div className="max-w-6xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-lg font-semibold mb-2">
                Fast Performance
              </h3>
              <p className="text-gray-600 text-sm">
                Optimized apps for blazing fast speed and smooth experience.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-lg font-semibold mb-2">
                Responsive Design
              </h3>
              <p className="text-gray-600 text-sm">
                Fully responsive layouts that work on all devices.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-lg font-semibold mb-2">Clean UI</h3>
              <p className="text-gray-600 text-sm">
                Modern and user-friendly interface design.
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export default Home;
