import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home/Home";
import About from "../pages/About/About";
import Services from "../pages/Services/Services";
import Collection from "../pages/Collection/Collection";
import Contact from "../pages/Contact/Contact";
import CollectionDetails from "../pages/InnerPages/CollectionDetails/CollectionDetails";
import ProductDetails from "../pages/InnerPages/ProductDetails/ProductDetails";
import CategoryDetails from "../pages/InnerPages/CategoryDetails/CategoryDetails";

/* ========================================
   ROUTER SYSTEM CONFIGURATION START
======================================== */
const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/services" element={<Services />} />
      <Route path="/collection" element={<Collection />} />
      <Route path="/collection/:collectionId" element={<CollectionDetails />} />
      <Route path="/product/:productId" element={<ProductDetails />} />
      <Route path="/category/:categoryId" element={<CategoryDetails />} />
      <Route path="/contact" element={<Contact />} />
      {/* Fallback redirect or simple element */}
      <Route path="*" element={<Home />} />
    </Routes>
  );
};
/* ========================================
   ROUTER SYSTEM CONFIGURATION END
======================================== */

export default AppRoutes;
