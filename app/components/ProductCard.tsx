"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "./CartProvider";
import { formatLkr } from "@/src/lib/whatsapp";
import type { Product } from "@/src/data/products";

export default function ProductCard({ product }: { product: Product }) {
  const { items, isReady, addToCart } = useCart();
  const [isRecentlyAdded, setIsRecentlyAdded] = useState(false);

  const cartItem = isReady ? items.find((item) => item.id === product.id) : undefined;
  const quantityInCart = cartItem?.quantity ?? 0;

  const isOutOfStock = !product.available || product.stock <= 0;
  const isAtStockLimit = quantityInCart >= product.stock;
  const isDisabled = isOutOfStock || isAtStockLimit;

  const handleAdd = () => {
    addToCart(product);
    setIsRecentlyAdded(true);
    window.setTimeout(() => {
      setIsRecentlyAdded(false);
    }, 1500);
  };

  let buttonLabel = "Add to Basket";
  if (isOutOfStock) {
    buttonLabel = "Out of Stock";
  } else if (isAtStockLimit) {
    buttonLabel = "Max Stock in Basket";
  } else if (isRecentlyAdded) {
    buttonLabel = "Added to Basket ✓";
  }

  return (
    <article className="flex flex-col">
      <div className="relative aspect-[3/4] rounded-[40px] md:rounded-[56px] overflow-hidden mb-8 ambient-shadow bg-surface-container-highest flex items-center justify-center">
        {product.image ? (
          <Image
            src={product.image}
            alt={`${product.name} ${product.weight}`}
            fill
            className="object-cover"
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-center px-8">
            <span className="font-serif italic text-3xl text-primary/75 mb-3">
              {product.name}
            </span>
            <span className="title-sm text-[10px] text-secondary tracking-[0.2em] mb-4">
              {product.weight} Pack
            </span>
            <span className="text-[11px] text-on-surface-variant/60 italic">
              Product details available via WhatsApp
            </span>
          </div>
        )}
      </div>

      <div className="flex justify-between items-baseline gap-4 mb-2">
        <h3 className="headline-md text-2xl md:text-3xl text-primary leading-tight">
          {product.name}
        </h3>
        <span className="title-sm text-xs text-on-surface-variant opacity-70">
          {product.weight}
        </span>
      </div>

      <div className="flex justify-between items-center mb-6">
        <p className="text-secondary font-bold text-xl">{formatLkr(product.price)}</p>
        <span
          className={`title-sm text-[10px] font-bold ${
            isOutOfStock ? "text-on-surface-variant/50" : "text-secondary"
          }`}
        >
          {isOutOfStock ? "Unavailable" : "Available to order"}
        </span>
      </div>

      <button
        type="button"
        onClick={handleAdd}
        disabled={isDisabled}
        className={`w-full py-4 px-6 rounded-2xl title-sm text-[10px] font-bold tracking-[0.2em] transition-all ${
          isDisabled
            ? "bg-surface-container text-on-surface-variant/50 cursor-not-allowed"
            : "signature-gradient text-white ambient-shadow hover:scale-[1.01] cursor-pointer"
        }`}
      >
        {buttonLabel}
      </button>

      {quantityInCart > 0 && (
        <p className="text-[11px] text-on-surface-variant mt-3 text-center opacity-75">
          {quantityInCart} in basket{" "}
          <Link
            href="/cart"
            className="text-secondary font-semibold underline underline-offset-4 hover:text-primary"
          >
            View Basket
          </Link>
        </p>
      )}
    </article>
  );
}
