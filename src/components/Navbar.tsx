"use client";

import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { useCartStore } from "@/store/useCartStore";
import { useState, useEffect } from "react";

export default function Navbar() {
  const { data: session } = useSession();
  const cartItems = useCartStore((state) => state.items);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="navbar">
      <div className="container nav-content">
        <Link href="/" className="logo">DRY BLOOM FOODS</Link>
        <ul className="nav-links" style={{ alignItems: "center" }}>
          <li><Link href="/">Home</Link></li>
          <li><Link href="/shop">Shop</Link></li>
          <li>
            <Link href="/cart" style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
              Cart 
              {mounted && cartCount > 0 && (
                <span style={{ 
                  backgroundColor: "var(--primary-cta)", 
                  color: "white", 
                  borderRadius: "50%", 
                  width: "20px", 
                  height: "20px", 
                  display: "flex", 
                  alignItems: "center", 
                  justifyContent: "center",
                  fontSize: "0.7rem"
                }}>
                  {cartCount}
                </span>
              )}
            </Link>
          </li>
          {session ? (
            <>
              {(session.user as any).role === "admin" && (
                <li><Link href="/admin" style={{ color: "var(--primary-cta)" }}>Admin</Link></li>
              )}
              {(session.user as any).role === "superadmin" && (
                <li><Link href="/superadmin" style={{ color: "var(--primary-cta)" }}>Superadmin</Link></li>
              )}
              <li style={{ color: "var(--secondary-accent)", fontWeight: "bold", fontSize: "0.9rem" }}>
                {session.user?.name}
              </li>
              <li>
                <button 
                  onClick={() => signOut()} 
                  style={{ 
                    background: "none", 
                    color: "var(--primary-dark)", 
                    fontWeight: "600",
                    padding: 0,
                    fontSize: "0.9rem"
                  }}
                >
                  Logout
                </button>
              </li>
            </>
          ) : (
            <li><Link href="/login">Login</Link></li>
          )}
        </ul>
      </div>
    </nav>
  );
}
