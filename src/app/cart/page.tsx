"use client";

import { useCartStore } from "@/store/useCartStore";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function CartPage() {
  const { items, updateQuantity, removeItem } = useCartStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  if (!mounted) return (
    <main className="container" style={{ padding: "4rem 0" }}>
      <h1 style={{ marginBottom: "2rem", color: "var(--primary-dark)" }}>Your Shopping Cart</h1>
      <p>Loading cart...</p>
    </main>
  );

  return (
    <main className="container" style={{ padding: "4rem 0" }}>
      <h1 style={{ marginBottom: "2rem", color: "var(--primary-dark)" }}>Your Shopping Cart</h1>
      
      {items.length > 0 ? (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 350px", gap: "2rem" }}>
          <div>
            <div style={{ borderBottom: "1px solid var(--background-highlight)", paddingBottom: "1rem" }}>
              {items.map((item) => (
                <div key={item.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1.5rem 0", borderBottom: "1px solid #eee" }}>
                  <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
                    <div style={{ width: "80px", height: "80px", backgroundColor: "var(--background-highlight)", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.6rem", textAlign: "center", padding: "5px" }}>
                      {item.name}
                    </div>
                    <div>
                      <h3 style={{ fontSize: "1.1rem" }}>{item.name}</h3>
                      <p style={{ fontSize: "0.9rem", color: "rgba(0,0,0,0.6)" }}>{item.weight}</p>
                      <button 
                        onClick={() => removeItem(item.id)}
                        style={{ background: "none", color: "red", fontSize: "0.8rem", padding: "0.5rem 0", fontWeight: "normal" }}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontWeight: "bold" }}>Rs. {item.price.toLocaleString()}</div>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginTop: "0.5rem" }}>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        style={{ padding: "0.2rem 0.6rem", border: "1px solid #ccc" }}
                      >-</button>
                      <span>{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        style={{ padding: "0.2rem 0.6rem", border: "1px solid #ccc" }}
                      >+</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/shop" style={{ display: "block", marginTop: "1rem", color: "var(--primary-cta)" }}>
              ← Continue Shopping
            </Link>
          </div>

          <div style={{ 
            padding: "2rem", 
            backgroundColor: "var(--background-highlight)", 
            borderRadius: "12px",
            height: "fit-content"
          }}>
            <h2 style={{ marginBottom: "1.5rem", fontSize: "1.5rem" }}>Order Summary</h2>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1rem" }}>
              <span>Subtotal</span>
              <span>Rs. {subtotal.toLocaleString()}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1.5rem" }}>
              <span>Shipping</span>
              <span style={{ fontSize: "0.8rem", textAlign: "right" }}>Calculated based on Sri Lankan districts</span>
            </div>
            <div style={{ 
              display: "flex", 
              justifyContent: "space-between", 
              fontWeight: "bold", 
              fontSize: "1.2rem", 
              borderTop: "1px solid rgba(0,0,0,0.1)",
              paddingTop: "1.5rem",
              marginBottom: "2rem"
            }}>
              <span>Total</span>
              <span>Rs. {subtotal.toLocaleString()}</span>
            </div>
            <button className="btn-primary" style={{ width: "100%", padding: "1rem" }}>
              Proceed to Checkout (COD)
            </button>
            <p style={{ fontSize: "0.7rem", marginTop: "1rem", textAlign: "center", color: "rgba(0,0,0,0.5)" }}>
              Payment via Cash on Delivery or Local Gateway
            </p>
          </div>
        </div>
      ) : (
        <div style={{ textAlign: "center", padding: "4rem 0" }}>
          <p style={{ fontSize: "1.2rem", marginBottom: "2rem" }}>Your cart is currently empty.</p>
          <Link href="/shop" className="btn-primary" style={{ padding: "1rem 2rem" }}>
            Start Shopping
          </Link>
        </div>
      )}
    </main>
  );
}
