"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "./CartProvider";

const NAV_LINKS = [
  { href: "/shop", label: "Shop" },
  { href: "/story", label: "Our Story" },
  { href: "/wholesale", label: "Wholesale" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const { cartCount, isReady } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="glass fixed top-0 w-full z-50 transition-all duration-300">
      <nav className="py-5 md:py-7 px-6 md:px-24 flex justify-between items-center">
        <div className="flex items-center gap-16">
          <Link
            href="/"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-2xl font-bold tracking-tighter text-primary italic leading-none"
          >
            Dry Bloom<sup>®</sup>
          </Link>
          <div className="hidden md:flex gap-10">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="title-sm text-[10px] text-on-surface hover:text-secondary transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4 md:gap-8">
          <Link
            href="/shop"
            className="md:hidden title-sm text-[10px] text-on-surface hover:text-secondary transition-colors"
          >
            Shop
          </Link>

          <Link
            href="/cart"
            aria-label={
              isReady && cartCount > 0
                ? `Shopping cart with ${cartCount} items`
                : "Shopping cart"
            }
            className="relative w-8 h-8 flex items-center justify-center text-primary hover:text-secondary transition-colors"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
              <path d="M3 6h18" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            {isReady && cartCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 bg-secondary text-white text-[10px] font-bold rounded-full flex items-center justify-center leading-none">
                {cartCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-expanded={isMobileMenuOpen}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            className="md:hidden w-8 h-8 flex items-center justify-center text-primary hover:text-secondary transition-colors cursor-pointer"
          >
            {isMobileMenuOpen ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-primary/10 px-6 py-5 flex flex-col gap-4 bg-surface/95">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="title-sm text-xs text-primary hover:text-secondary transition-colors py-1"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/cart"
            onClick={() => setIsMobileMenuOpen(false)}
            className="title-sm text-xs text-secondary font-bold py-1"
          >
            Basket{isReady && cartCount > 0 ? ` (${cartCount})` : ""}
          </Link>
        </div>
      )}
    </header>
  );
}
