// app/product/[id]/page.tsx
"use client";

import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useParams } from "next/navigation";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/models/product";

export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const { add } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const docRef = doc(db, "products", id as string);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setProduct(docSnap.data() as Product);
        } else {
          console.warn("No such product!");
        }
      } catch (err) {
        console.error("❌ Error fetching product:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status" />
        <p className="mt-2 text-muted">Loading product details...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center py-5 text-muted">
        <p>Product not found.</p>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="row align-items-center">
        <div className="col-md-6">
          <img
            src={product.image || "/images/placeholder.png"}
            alt={product.title}
            className="img-fluid rounded shadow-sm"
          />
        </div>

        <div className="col-md-6">
          <h2 className="fw-bold">{product.title}</h2>
          <p className="text-muted">{product.description}</p>

          <h4 className="text-primary fw-bold mb-3">
            ₹{(product.price / 100).toFixed(2)}
          </h4>

          <button
            className="btn btn-primary px-4"
            onClick={() => add(product, 1)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
