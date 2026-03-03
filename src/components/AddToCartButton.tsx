"use client";

import { useCartStore } from "@/store/useCartStore";
import { Product } from "@/data/products";
import { useState, useEffect } from "react";

export default function AddToCartButton({ product, style }: { product: Product, style?: React.CSSProperties }) {
  const addItem = useCartStore((state) => state.addItem);
  const [added, setAdded] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleAdd = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (!mounted) return <button className="btn-primary" style={{ ...style }}>Add to Cart</button>;

  return (
    <button 
      onClick={handleAdd} 
      className="btn-primary" 
      style={{ 
        ...style,
        backgroundColor: added ? "var(--secondary-accent)" : "var(--primary-cta)",
        transition: "all 0.3s ease"
      }}
    >
      {added ? "✓ Added!" : "Add to Cart"}
    </button>
  );
}
