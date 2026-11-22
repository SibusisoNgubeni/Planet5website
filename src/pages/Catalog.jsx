import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { catInfo } from "../data/categories";
import useSeo from "../hooks/useSeo";
import { useCatalogFilter } from "../hooks/useCatalogFilter";
import CategoryFilterBar from "../components/catalog/CategoryFilterBar";
import ProductCard from "../components/catalog/ProductCard";

export default function Catalog({ search }) {
  const navigate = useNavigate();
  const { category } = useParams();
  const cat = catInfo(category);
  useSeo({
    title: cat ? `${cat.label} in Rustenburg, North West | Planet 5` : "Our Services & Work | Rustenburg, North West | Planet 5",
    description: cat ? cat.seo : "Custom furniture, kitchen cabinets, wardrobes, tiling and renovations in Rustenburg and the North West.",
    path: category ? `/catalog/${category}` : "/catalog",
  });
  const { activeCategory, setActiveCategory, results } = useCatalogFilter({ category, search });

  const selectCategory = (key) => {
    setActiveCategory(key);
    navigate(key === "all" ? "/catalog" : `/catalog/${key}`);
  };

  return (
    <div className="min-h-screen bg-paper text-ink">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-14">
        <p className="font-mono text-xs uppercase tracking-[0.25em] mb-3 text-walnut">Our work</p>
        <h1 className="font-display text-4xl mb-8">{cat ? `${cat.label} in Rustenburg` : "Our services and work"}</h1>

        <CategoryFilterBar activeCategory={activeCategory} onSelect={selectCategory} resultCount={results.length} />
        <div className="h-8 tick-rule mb-8" />

        {results.length === 0 ? (
          <div className="py-24 text-center">
            <p className="font-display text-2xl mb-2">Nothing matches yet.</p>
            <p className="font-body text-sm opacity-60">Try a different search term or clear the category filter.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
            {results.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
