// components/ProductCard.tsx
"use client";
import Link from "next/link";
import type { Product } from "../models/product";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();

  return (
    <div className="card h-100 shadow-sm border-0">
      <img
        src={product.image || "/images/placeholder.png"}
        className="card-img-top"
        alt={product.title}
        style={{ objectFit: "cover", height: 220 }}
      />

      <div className="card-body d-flex flex-column">
        <h5 className="card-title fw-semibold">{product.title}</h5>
        <p className="card-text flex-grow-1 text-muted small">
          {product.description?.slice(0, 60) ?? ""}...
        </p>

        <div className="d-flex justify-content-between align-items-center">
          <strong className="text-primary fs-6">
            ₹{(product.price / 100).toFixed(2)}
          </strong>

          <div>
            <Link
              href={`/product/${product.id}`}
              className="btn btn-sm btn-outline-primary me-2"
            >
              View
            </Link>

            <button
              className="btn btn-sm btn-primary"
              onClick={() => add(product, 1)}
            >
              Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
