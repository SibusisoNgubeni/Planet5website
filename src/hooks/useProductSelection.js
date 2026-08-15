import { useEffect, useState } from "react";
import { FINISHES } from "../data/categories";
import { useCart } from "./useCart";

export function useProductSelection(product) {
  const finishes = FINISHES[product.category];
  const { addItem, setDrawerOpen } = useCart();

  const [activeImg, setActiveImg] = useState(0);
  const [finish, setFinish] = useState(finishes[0]);
  const [size, setSize] = useState(product.sizes[0]);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  // Reset the configurator whenever the underlying product changes.
  useEffect(() => {
    setActiveImg(0);
    setFinish(FINISHES[product.category][0]);
    setSize(product.sizes[0]);
    setQty(1);
    setAdded(false);
  }, [product.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const addToCart = () => {
    addItem({
      lineId: `${product.id}-${finish.name}-${size.label}`,
      id: product.id,
      name: product.name,
      price: product.price,
      category: product.category,
      finish: finish.name,
      size: size.label,
      image: product.images[0],
      qty,
    });
    setAdded(true);
    setTimeout(() => setDrawerOpen(true), 250);
  };

  return {
    finishes,
    activeImg, setActiveImg,
    finish, setFinish,
    size, setSize,
    qty, setQty,
    added, addToCart,
  };
}
