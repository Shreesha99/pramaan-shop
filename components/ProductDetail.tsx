// components/ProductDetail.tsx
"use client";
import type { Product } from "../models/product";
import { useCart } from "../context/CartContext";
import { useState } from "react";

export default function ProductDetail({ product }: { product: Product }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  return (
    <div className="row">
      <div className="col-md-6">
        <img
          src={product.image || "/images/placeholder.png"}
          className="img-fluid"
          alt={product.title}
        />
      </div>
      <div className="col-md-6">
        <h2>{product.title}</h2>
        <p>{product.description}</p>
        <h4>₹{(product.price / 100).toFixed(2)}</h4>
        <div className="d-flex align-items-center my-3">
          <input
            className="form-control w-25 me-2"
            type="number"
            min={1}
            value={qty}
            onChange={(e) => setQty(Number(e.target.value))}
          />
          <button className="btn btn-primary" onClick={() => add(product, qty)}>
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}
