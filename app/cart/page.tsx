"use client";
import { useCart } from "../../context/CartContext";
import Link from "next/link";
import Script from "next/script";
import { useState } from "react";
import { createOrder } from "../../lib/firebase";

declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function CartPage() {
  const { items, remove, updateQty, total, clear } = useCart();
  const [loading, setLoading] = useState(false);

  async function handleCheckout() {
    try {
      setLoading(true);
      const res = await fetch("/api/create-razorpay-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: total }), // in paise
      });

      const order = await res.json();
      if (!order.id) throw new Error("Razorpay order not created");

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: "MyShop",
        description: "Order Payment",
        order_id: order.id,
        handler: async function (response: any) {
          const verifyRes = await fetch("/api/verify-razorpay-payment", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(response),
          });

          const result = await verifyRes.json();

          if (result.success) {
            // ✅ Verified on server, now save order
            await createOrder({
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature,
              items,
              total,
              createdAt: new Date().toISOString(),
            });
            clear();
            window.location.href = "/success";
          } else {
            alert("Payment verification failed! Please contact support.");
          }
        },

        prefill: {
          name: "Customer",
          email: "customer@example.com",
          contact: "9999999999",
        },
        theme: { color: "#0d6efd" },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error(err);
      alert("Checkout failed!");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" />
      <h1>Cart</h1>
      {items.length === 0 ? (
        <div>
          <p>Your cart is empty.</p>
          <Link href="/">Continue shopping</Link>
        </div>
      ) : (
        <>
          <ul className="list-group mb-3">
            {items.map((it) => (
              <li
                key={it.product.id}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                <div>
                  <strong>{it.product.title}</strong>
                  <div className="small">
                    ₹{(it.product.price / 100).toFixed(2)}
                  </div>
                </div>
                <div className="d-flex align-items-center">
                  <input
                    type="number"
                    value={it.quantity}
                    min={1}
                    style={{ width: 70 }}
                    onChange={(e) =>
                      updateQty(it.product.id, Number(e.target.value))
                    }
                    className="form-control me-2"
                  />
                  <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => remove(it.product.id)}
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="d-flex justify-content-between align-items-center mb-3">
            <strong>Total: ₹{(total / 100).toFixed(2)}</strong>
            <div>
              <button
                className="btn btn-success"
                disabled={loading}
                onClick={handleCheckout}
              >
                {loading ? "Processing..." : "Pay with Razorpay"}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
