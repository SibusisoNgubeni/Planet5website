import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { catInfo } from "../../data/categories";
import { fmt } from "../../utils/format";

export default function ProductCard({ product, index = 0, showCategory = true }) {
  const navigate = useNavigate();
  const cat = catInfo(product.category);

  return (
    <motion.button
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: (index % 6) * 0.05 }}
      onClick={() => navigate(`/product/${product.id}`)}
      className="text-left group"
    >
      <div className="overflow-hidden rounded-sm mb-4 border border-line">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      {showCategory && (
        <div className="flex items-center gap-2 mb-1">
          {React.createElement(cat.icon, { size: 12, color: cat.accent })}
          <p className="font-mono text-[11px] uppercase tracking-wider" style={{ color: cat.accent }}>
            {cat.label}
          </p>
        </div>
      )}
      <h3 className="font-display text-xl mb-1">{product.name}</h3>
      <p className="font-body text-sm opacity-70 mb-1 line-clamp-2">{product.blurb}</p>
      <p className="font-mono text-sm">
        {fmt(product.price)} <span className="opacity-50">/ {product.unit}</span>
      </p>
    </motion.button>
  );
}
