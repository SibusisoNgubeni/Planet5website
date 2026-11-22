import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { CATEGORIES } from "../data/categories";
import { PRODUCTS } from "../data/products";
import { AREAS } from "../data/seo";
import ProductCard from "../components/catalog/ProductCard";
import useSeo from "../hooks/useSeo";

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] } }),
};
const FEATURED = ["f1", "k1", "w1"];

export default function Home() {
  const navigate = useNavigate();
  useSeo({
    title: "Custom Furniture, Kitchens, Wardrobes, Tiling & Renovations in Rustenburg | Planet 5",
    description: "Planet 5 builds custom furniture, kitchen cabinets and wardrobes, and does tiling and renovations in Rustenburg and across the North West. Request a free quote.",
    path: "/",
  });

  return (
    <div className="bg-ink text-paper">
      <div className="sa-stripe" aria-hidden="true" />
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-10 pt-20 pb-24 grid md:grid-cols-2 gap-12 items-center">
          <motion.div initial="hidden" animate="show" variants={fadeUp}>
            <p className="font-body text-sm mb-6 text-brassLight">Proudly South African · Rustenburg, North West</p>
            <h1 className="font-display text-5xl md:text-6xl leading-[1.05] mb-6">
              Custom furniture, kitchens and renovations in Rustenburg.
            </h1>
            <p className="font-body text-base md:text-lg mb-10 max-w-md text-brassLight">
              We build custom furniture, kitchen cabinets and wardrobes, and we do tiling and
              renovations for homes across the North West. Everything is measured and fitted on site.
            </p>
            <div className="flex flex-wrap gap-4">
              <button onClick={() => navigate("/quote")} className="font-body text-sm px-6 py-3 rounded-full inline-flex items-center gap-2 transition-transform hover:-translate-y-0.5 bg-paper text-ink">
                Get a free quote <ArrowRight size={16} />
              </button>
              <button onClick={() => navigate("/catalog")} className="font-body text-sm px-6 py-3 rounded-full border border-lineDark text-paper">
                See our work
              </button>
            </div>
          </motion.div>
          <motion.div initial="hidden" animate="show" variants={fadeUp} custom={1}>
            <img src="https://picsum.photos/seed/planet5hero/900/1000" alt="Custom fitted cabinetry by Planet 5 in a Rustenburg home" className="rounded-sm w-full h-[440px] object-cover" />
          </motion.div>
        </div>
        <div className="h-6 tick-rule-dark opacity-60" />
      </section>

      <section className="max-w-7xl mx-auto px-6 md:px-10 py-20">
        <h2 className="font-display text-3xl mb-10">What we do</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CATEGORIES.map((c, i) => (
            <motion.button key={c.key} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} variants={fadeUp} custom={i % 3}
              onClick={() => navigate(`/catalog/${c.key}`)}
              className="text-left rounded-sm p-8 group transition-transform hover:-translate-y-1 bg-ink2 border border-lineDark">
              <c.icon size={28} style={{ color: c.accent }} />
              <h3 className="font-display text-2xl mt-6 mb-2">{c.label}</h3>
              <p className="font-body text-sm mb-6 text-brassLight">{c.blurb}</p>
              <span className="font-body text-sm inline-flex items-center gap-1 group-hover:gap-2 transition-all" style={{ color: c.accent }}>
                View {c.label.toLowerCase()} <ArrowRight size={13} />
              </span>
            </motion.button>
          ))}
        </div>
      </section>

      <section className="py-20 bg-paper text-ink">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="flex items-baseline justify-between mb-10">
            <h2 className="font-display text-3xl">Recent projects</h2>
            <button onClick={() => navigate("/catalog")} className="font-body text-sm text-walnut">All our work →</button>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {FEATURED.map((id, i) => <ProductCard key={id} product={PRODUCTS.find((p) => p.id === id)} index={i} />)}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 md:px-10 py-20">
        <h2 className="font-display text-3xl mb-4">Serving Rustenburg and the North West</h2>
        <p className="font-body text-base max-w-2xl mb-8 text-brassLight">
          Our workshop is in Rustenburg. We travel for site measurements and installations in these areas and
          the surrounding North West towns.
        </p>
        <ul className="flex flex-wrap gap-3">
          {AREAS.map((a) => (
            <li key={a} className="font-body text-sm px-4 py-2 rounded-full border border-lineDark">{a}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
