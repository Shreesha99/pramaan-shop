"use client";

import { useCart } from "@/context/CartContext";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const { count } = useCart();
  const [cartCount, setCartCount] = useState(count);

  useEffect(() => {
    setCartCount(count);
    const handler = () => setCartCount(count);
    window.addEventListener("cart-updated", handler);
    return () => window.removeEventListener("cart-updated", handler);
  }, [count]);

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
      <div className="container py-2">
        <Link href="/" className="navbar-brand fs-5 fw-semibold text-primary">
          🛍️ Shop
        </Link>
        <Link href="/admin" className="nav-link fw-semibold text-dark">
          Dashboard
        </Link>

        <div className="ms-auto d-flex align-items-center gap-3">
          <Link
            href="/cart"
            className="btn btn-outline-primary position-relative"
          >
            🛒
            {cartCount > 0 && (
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}
