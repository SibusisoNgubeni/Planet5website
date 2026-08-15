import React from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X, ShoppingBag } from "lucide-react";
import { useCart } from "../../hooks/useCart";
import { fmt } from "../../utils/format";
import CartLineItem from "./CartLineItem";

export default function CartDrawer() {
  const navigate = useNavigate();
  const { items, subtotal, drawerOpen, setDrawerOpen, updateQty, removeItem } = useCart();

  return (
    <AnimatePresence>
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/50"
            onClick={() => setDrawerOpen(false)}
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-md h-full flex flex-col bg-paper text-ink"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-line">
              <h2 className="font-display text-2xl">Your Cart</h2>
              <button onClick={() => setDrawerOpen(false)} className="p-1">
                <X size={20} />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-3 px-6 text-center">
                <ShoppingBag size={28} className="opacity-30" />
                <p className="font-body text-sm opacity-60">
                  Your cart is empty. Browse the catalog to add pieces.
                </p>
                <button
                  onClick={() => {
                    setDrawerOpen(false);
                    navigate("/catalog");
                  }}
                  className="font-body text-sm px-5 py-2.5 rounded-full mt-2 bg-ink text-paper"
                >
                  Browse Catalog
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-6 py-4 space-y-5">
                  {items.map((i) => (
                    <CartLineItem key={i.lineId} item={i} onQtyChange={updateQty} onRemove={removeItem} />
                  ))}
                </div>
                <div className="px-6 py-5 border-t border-line">
                  <div className="flex justify-between font-body text-sm mb-1">
                    <span className="opacity-60">Subtotal</span>
                    <span className="font-mono">{fmt(subtotal)}</span>
                  </div>
                  <p className="font-body text-xs opacity-50 mb-5">
                    Final pricing confirmed after design review.
                  </p>
                  <button
                    onClick={() => {
                      setDrawerOpen(false);
                      navigate("/quote");
                    }}
                    className="w-full font-body text-sm px-6 py-3 rounded-full bg-brass text-ink"
                  >
                    Request Quote for Cart
                  </button>
                </div>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
