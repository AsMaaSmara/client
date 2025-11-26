import React from "react";
import { Toaster } from "react-hot-toast";
import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home/Home";
import Shop from "../pages/Shop/Shop";
import Categories from "../components/Categories/Categories";
import ProductDetails from "../pages/ProductDetails/ProductDetails";
import Blog from "../pages/Blog/Blog";
import Contact from "../pages/Contact/Contact";

function App() {
  return (
    <>
      {/* Toaster component to display toast notifications */}
      <Toaster position="bottom-right" />
      {/*  Routes component to define application routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/shop/:category" element={<Categories />} />
        <Route path="//shop/:category/:id" element={<ProductDetails />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  );
}

export default App;
