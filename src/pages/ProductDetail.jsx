import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Check, ShoppingBag } from "lucide-react";
import { catInfo } from "../data/categories";
import { PRODUCTS } from "../data/products";
import useSeo from "../hooks/useSeo";
import { useProductSelection } from "../hooks/useProductSelection";
import ImageGallery from "../components/product/ImageGallery";
import FinishSelector from "../components/product/FinishSelector";
import SizeSelector from "../components/product/SizeSelector";
import QuantityStepper from "../components/product/QuantityStepper";

export default function ProductDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const product = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];
  const cat = catInfo(product.category);
  useSeo({
    title: `${product.name} | ${cat.label} in Rustenburg | Planet 5`,
    description: `${product.blurb} Made and fitted by Planet 5 in Rustenburg and the North West. Request a free quote.`,
    path: `/product/${product.id}`,
  });

  const {
    finishes, activeImg, setActiveImg, finish, setFinish,
    size, setSize, qty, setQty, added, addToCart,
  } = useProductSelection(product);

  return (
    <div className="min-h-screen bg-paper text-ink">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-10">
        <button
          onClick={() => navigate(`/catalog/${product.category}`)}
          className="font-mono text-xs inline-flex items-center gap-1 mb-8 opacity-70 hover:opacity-100"
        >
          <ArrowLeft size={13} /> Back to {cat.label}
        </button>

        <div className="grid md:grid-cols-2 gap-12">
          <ImageGallery images={product.images} activeImg={activeImg} onSelect={setActiveImg} />

          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}>
            <div className="flex items-center gap-2 mb-2">
              <cat.icon size={13} color={cat.accent} />
              <p className="font-mono text-[11px] uppercase tracking-wider" style={{ color: cat.accent }}>
                {cat.label}
              </p>
            </div>
            <h1 className="font-display text-4xl mb-3">{product.name}</h1>
            <p className="font-body text-base opacity-70 mb-5 max-w-md">{product.blurb}</p>
            <div className="mb-8" />

            <FinishSelector finishes={finishes} selected={finish} onSelect={setFinish} />
            <SizeSelector sizes={product.sizes} selected={size} onSelect={setSize} />
            <QuantityStepper qty={qty} onChange={setQty} />

            <div className="flex flex-wrap gap-3">
              <button
                onClick={addToCart}
                className="font-body text-sm px-6 py-3 rounded-full inline-flex items-center gap-2 transition-transform hover:-translate-y-0.5 bg-ink text-paper"
              >
                {added ? (
                  <>
                    <Check size={16} /> Added to list
                  </>
                ) : (
                  <>
                    <ShoppingBag size={16} /> Add to Quote List
                  </>
                )}
              </button>
              <button
                onClick={() => navigate(`/quote?product=${product.id}`)}
                className="font-body text-sm px-6 py-3 rounded-full border border-line transition-colors"
              >
                Request a Quote
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
