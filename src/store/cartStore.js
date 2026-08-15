import { create } from "zustand";

export const useCartStore = create((set, get) => ({
  items: [],
  drawerOpen: false,

  setDrawerOpen: (open) => set({ drawerOpen: open }),

  addItem: (item) => {
    const items = get().items;
    const idx = items.findIndex((i) => i.lineId === item.lineId);
    if (idx >= 0) {
      const copy = [...items];
      copy[idx] = { ...copy[idx], qty: copy[idx].qty + item.qty };
      set({ items: copy });
    } else {
      set({ items: [...items, item] });
    }
  },

  updateQty: (lineId, delta) =>
    set({
      items: get().items.map((i) =>
        i.lineId === lineId ? { ...i, qty: Math.max(1, i.qty + delta) } : i
      ),
    }),

  removeItem: (lineId) =>
    set({ items: get().items.filter((i) => i.lineId !== lineId) }),

  clear: () => set({ items: [] }),

  count: () => get().items.reduce((s, i) => s + i.qty, 0),
  subtotal: () => get().items.reduce((s, i) => s + i.qty * i.price, 0),
}));
