import React from "react";
import { motion } from "framer-motion";

export default function ImageGallery({ images, activeImg, onSelect }) {
  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
      <div className="rounded-sm overflow-hidden mb-3 border border-line">
        <img src={images[activeImg]} alt="" className="w-full h-[420px] object-cover" />
      </div>
      <div className="flex gap-3">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => onSelect(i)}
            className={`w-20 h-16 rounded-sm overflow-hidden shrink-0 ${
              i === activeImg ? "border-2 border-brass" : "border border-line"
            }`}
          >
            <img src={img} alt="" className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </motion.div>
  );
}
