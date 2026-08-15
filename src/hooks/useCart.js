import { useCartStore } from "../store/cartStore";

// Components consume the cart through this hook rather than reaching into
// the zustand store directly — if the store shape changes, only this file
// needs to change.
export function useCart() {
  const items = useCartStore((s) => s.items);
  const drawerOpen = useCartStore((s) => s.drawerOpen);
  const setDrawerOpen = useCartStore((s) => s.setDrawerOpen);
  const addItem = useCartStore((s) => s.addItem);
  const updateQty = useCartStore((s) => s.updateQty);
  const removeItem = useCartStore((s) => s.removeItem);
  const clear = useCartStore((s) => s.clear);

  const count = items.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = items.reduce((sum, i) => sum + i.qty * i.price, 0);

  return {
    items, count, subtotal, drawerOpen,
    setDrawerOpen, addItem, updateQty, removeItem, clear,
  };
}
