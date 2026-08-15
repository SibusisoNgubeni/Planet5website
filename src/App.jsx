import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Nav from "./components/layout/Nav";
import Footer from "./components/layout/Footer";
import CartDrawer from "./components/cart/CartDrawer";
import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import ProductDetail from "./pages/ProductDetail";
import QuoteForm from "./pages/QuoteForm";
import useScrollToTop from "./hooks/useScrollToTop";

export default function App() {
  const [search, setSearch] = useState("");
  useScrollToTop();

  return (
    <div className="font-body min-h-screen">
      <Nav search={search} setSearch={setSearch} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalog" element={<Catalog search={search} />} />
        <Route path="/catalog/:category" element={<Catalog search={search} />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/quote" element={<QuoteForm />} />
      </Routes>
      <Footer />
      <CartDrawer />
    </div>
  );
}
