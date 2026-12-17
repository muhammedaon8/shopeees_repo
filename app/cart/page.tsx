"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type CartItem = { productId: number; quantity: number };

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const userId = "guest";

  useEffect(() => {
    fetch(`/api/cart?userId=${userId}`)
      .then((r) => r.json())
      .then((data: { cart: CartItem[] }) => {
        setCart(data.cart ?? []);
        setLoading(false);
      });
  }, []);

  async function remove(productId: number) {
    const res = await fetch("/api/cart", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, productId }),
    });
    const data = await res.json();
    setCart(data.cart ?? []);
  }

  async function checkout() {
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId }),
    });
    const data = await res.json();
    if (!res.ok) {
      setMessage(data.error || "Checkout failed");
      return;
    }
    setMessage(data.message);
    setCart([]);
  }

  return (
    <main style={{ minHeight: "100vh", background: "#050505", color: "white", padding: 40 }}>
      <nav style={{ marginBottom: 30, display: "flex", gap: 16, alignItems: "center" }}>
        <Link href="/" style={{ color: "#c4ff00", fontWeight: 900, letterSpacing: "2px", fontFamily: "Orbitron" }}>
          ← SHOPEEES
        </Link>
        <h1 style={{ color: "#c4ff00", textShadow: "0 0 15px #b6ff0060" }}>Your Cart</h1>
      </nav>

      {loading ? (
        <p>Loading cart...</p>
      ) : cart.length === 0 ? (
        <div style={{ textAlign: "center", padding: 60 }}>
          <div style={{ fontSize: 60, marginBottom: 16 }}>🛒</div>
          <h2>Your cart is empty</h2>
          <p style={{ color: "#999" }}>Add some products to get started.</p>
          <Link
            href="/"
            style={{ display: "inline-block", marginTop: 20, padding: "12px 24px", background: "#c4ff00", color: "black", borderRadius: "5px", fontWeight: 900 }}
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 120px 120px 120px 120px", gap: 12, alignItems: "center", padding: "12px 0", borderBottom: "1px solid #252525", fontSize: 12, color: "#999", marginBottom: 16 }}>
            <div>Product</div>
            <div>Price</div>
            <div>Qty</div>
            <div>Total</div>
            <div>Action</div>
          </div>
          {cart.map((item) => (
            <div key={item.productId} style={{ display: "grid", gridTemplateColumns: "1fr 120px 120px 120px 120px", gap: 12, alignItems: "center", padding: "16px 0", borderBottom: "1px solid #1a1a1a" }}>
              <div>
                <strong>Product #{item.productId}</strong>
              </div>
              <div>Rs. {item.quantity * 999}</div>
              <div>{item.quantity}</div>
              <div>Rs. {item.quantity * 999}</div>
              <button
                onClick={() => remove(item.productId)}
                style={{ background: "transparent", border: "1px solid #c4ff00", color: "#c4ff00", padding: "6px 12px", borderRadius: 4, cursor: "pointer", fontSize: 11 }}
              >
                Remove
              </button>
            </div>
          ))}
          <div style={{ marginTop: 30, display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 20, borderTop: "1px solid #252525" }}>
            <div>
              <strong>Items: {cart.length}</strong>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ color: "#999", fontSize: 12 }}>Total</div>
              <div style={{ color: "#c4ff00", fontSize: 20, fontWeight: 900 }}>
                Rs. {cart.reduce((s, i) => s + i.quantity * 999, 0).toLocaleString()}
              </div>
            </div>
          </div>
          {message && <p style={{ marginTop: 16, color: "#c4ff00" }}>{message}</p>}
          <div style={{ marginTop: 24, display: "flex", gap: 12 }}>
            <button
              onClick={checkout}
              disabled={cart.length === 0}
              style={{ flex: 1, padding: "14px", background: "#c4ff00", color: "black", border: "none", borderRadius: 6, fontWeight: 900, cursor: "pointer", fontSize: 14, letterSpacing: "1px" }}
            >
              Confirm Purchase
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
