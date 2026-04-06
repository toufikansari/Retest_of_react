import React from "react";
import {Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

// // Pages
// const Home = () => <h1 className="p-4 text-xl">Home Page</h1>;
// const About = () => <h1 className="p-4 text-xl">About Page</h1>;
// const Contact = () => <h1 className="p-4 text-xl">Contact Page</h1>;

import Home from "./pages/Home"
import About from "./pages/About";
import Products from "./pages/Products";
import Footer from "./components/Footer";
const App = () => {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Products />} />
      </Routes>
      <Footer/>
    </>
  );
};

export default App;
