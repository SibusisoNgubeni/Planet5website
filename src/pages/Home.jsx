import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { CATEGORIES } from "../data/categories";
import { PRODUCTS } from "../data/products";
import ProductCard from "../components/catalog/ProductCard";

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="bg-ink text-paper">
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-10 pt-20 pb-24 grid md:grid-cols-2 gap-12 items-center">
          <motion.div initial="hidden" animate="show" variants={fadeUp}>
            <p className="font-mono text-xs tracking-[0.25em] uppercase mb-6 text-brassLight">
              Bespoke Interiors — Est. Workshop
            </p>
            <h1 className="font-display text-5xl md:text-6xl leading-[1.05] mb-6">
              Furniture built to the millimeter of your room.
            </h1>
            <p className="font-body text-base md:text-lg mb-10 max-w-md text-brassLight">
              Custom furniture, fitted cabinetry, and home theater audio — designed,
              built, and installed around the exact dimensions of your space.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => navigate("/catalog")}
                className="font-body text-sm px-6 py-3 rounded-full inline-flex items-center gap-2 transition-transform hover:-translate-y-0.5 bg-paper text-ink"
              >
                Browse the Catalog <ArrowRight size={16} />
              </button>
              <button
                onClick={() => navigate("/quote")}
                className="font-body text-sm px-6 py-3 rounded-full border border-lineDark text-paper transition-colors"
              >
                Start a Custom Quote
              </button>
            </div>
          </motion.div>
          <motion.div initial="hidden" animate="show" variants={fadeUp} custom={1} className="relative">
            <img
              src="https://picsum.photos/seed/heroatelier/900/1000"
              alt="Workshop piece"
              className="rounded-sm w-full h-[440px] object-cover"
            />
            
          </motion.div>
        </div>
        <div className="h-6 tick-rule-dark opacity-60" />
      </section>

      <section className="max-w-7xl mx-auto px-6 md:px-10 py-20">
        <div className="flex items-baseline justify-between mb-10">
          <h2 className="font-display text-3xl">Three disciplines, one shop.</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {CATEGORIES.map((c, i) => (
            <motion.button
              key={c.key}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeUp}
              custom={i}
              onClick={() => navigate(`/catalog/${c.key}`)}
              className="text-left rounded-sm p-8 group transition-transform hover:-translate-y-1 bg-ink2 border border-lineDark"
            >
              <c.icon size={28} style={{ color: c.accent }} />
              <h3 className="font-display text-2xl mt-6 mb-2">{c.label}</h3>
              <p className="font-body text-sm mb-6 text-brassLight">
                {c.key === "furniture" && "Tables, seating, and casegoods built piece by piece."}
                {c.key === "cabinets" && "Fitted storage systems engineered to your exact walls."}
                {c.key === "audio" && "Calibrated home theater and reference listening systems."}
              </p>
              <span
                className="font-mono text-xs inline-flex items-center gap-1 group-hover:gap-2 transition-all"
                style={{ color: c.accent }}
              >
                View pieces <ArrowRight size={13} />
              </span>
            </motion.button>
          ))}
        </div>
      </section>

      <section className="py-20 bg-paper text-ink">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="flex items-baseline justify-between mb-10">
            <h2 className="font-display text-3xl">Recently completed</h2>
            <button onClick={() => navigate("/catalog")} className="font-mono text-xs uppercase tracking-wider text-walnut">
              Full catalog →
            </button>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {PRODUCTS.slice(0, 3).map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
