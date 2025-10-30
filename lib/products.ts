// lib/products.ts
import type { Product } from "../models/product";
// Simple static products to start
export const sampleProducts: Product[] = [
  {
    id: "p1",
    title: "Minimal Backpack",
    description: "Waterproof, 20L capacity",
    price: 2999,
    image: "/images/backpack.jpg",
    inventory: 12,
    sku: "BP-001",
  },
  {
    id: "p2",
    title: "Wireless Headphones",
    description: "Noise-cancelling, 30h battery",
    price: 7999,
    image: "/images/headphones.jpg",
    inventory: 7,
    sku: "HP-011",
  },
];

// Firestore helpers (optional) — adapt to your project’s firebase.ts
export async function fetchProductsFromFirestore() {
  // If you want dynamic product listing from Firestore, implement here.
  // Return sampleProducts for now.
  return sampleProducts;
}

export async function fetchProductById(id: string) {
  return sampleProducts.find((p) => p.id === id) ?? null;
}
