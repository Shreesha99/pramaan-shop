"use client";

import { useEffect, useState } from "react";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "@/lib/firebase";
import ProductList from "@/components/ProductList";
import type { Product } from "@/models/product";

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const q = query(
          collection(db, "products"),
          orderBy("createdAt", "desc")
        );
        const snapshot = await getDocs(q);

        const items: Product[] = snapshot.docs.map((doc) => {
          const data = doc.data() as Omit<Product, "id">;
          return { id: doc.id, ...data };
        });

        setProducts(items);
      } catch (err) {
        console.error("❌ Error loading products:", err);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  return (
    <div className="py-4">
      <h2 className="fw-bold mb-4 text-center">🛍️ Explore Our Products</h2>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status" />
          <p className="mt-2 text-muted">Loading products...</p>
        </div>
      ) : products.length > 0 ? (
        <ProductList products={products} />
      ) : (
        <div className="text-center text-muted py-5">
          <p>No products available yet.</p>
        </div>
      )}
    </div>
  );
}
