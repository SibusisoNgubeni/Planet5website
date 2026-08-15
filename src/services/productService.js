import { PRODUCTS } from "../data/products";

// Simulated network latency so this layer behaves like a real API client.
// Swap the bodies of these functions for real `fetch` calls without
// touching any component or hook that depends on them.
const LATENCY_MS = 0;
const delay = (v) => new Promise((resolve) => setTimeout(() => resolve(v), LATENCY_MS));

export async function fetchProducts() {
  return delay(PRODUCTS);
}

export async function fetchProductById(id) {
  const product = PRODUCTS.find((p) => p.id === id);
  return delay(product || null);
}

export async function fetchProductsByCategory(category) {
  const list = category ? PRODUCTS.filter((p) => p.category === category) : PRODUCTS;
  return delay(list);
}

export function filterProducts(products, { category = "all", search = "" } = {}) {
  const q = search.trim().toLowerCase();
  return products
    .filter((p) => category === "all" || p.category === category)
    .filter((p) => !q || p.name.toLowerCase().includes(q) || p.blurb.toLowerCase().includes(q));
}
