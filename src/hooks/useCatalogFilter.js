import { useEffect, useMemo, useState } from "react";
import { PRODUCTS } from "../data/products";
import { filterProducts } from "../services/productService";

export function useCatalogFilter({ category, search }) {
  const [activeCategory, setActiveCategory] = useState(category || "all");

  useEffect(() => {
    setActiveCategory(category || "all");
  }, [category]);

  const results = useMemo(
    () => filterProducts(PRODUCTS, { category: activeCategory, search }),
    [activeCategory, search]
  );

  return { activeCategory, setActiveCategory, results };
}
