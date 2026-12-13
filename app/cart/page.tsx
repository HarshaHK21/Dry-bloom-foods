"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart, type CartItem as CartItemType } from "../components/CartProvider";
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppOrderUrl,
  formatLkr,
  validateCheckoutDetails,
  type CheckoutValidationErrors,
} from "@/src/lib/whatsapp";

export default function CartPage() {
  const { items, isReady, cartCount, subtotal, updateQuantity, removeFromCart, clearCart } =
    useCart();

  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<CheckoutValidationErrors>({});
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  const handleCheckoutSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (items.length === 0) {
      return;
    }

    const validationErrors = validateCheckoutDetails({
      name,
      phone,
      address,
      note,
    });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setWhatsappUrl(null);
      return;
    }

    setErrors({});
    const message = buildWhatsAppOrderMessage({
      items,
      subtotal,
      customer: { name, phone, address, note },
    });
    const url = buildWhatsAppOrderUrl(message);
    setWhatsappUrl(url);

    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* 1. CART HERO */}
      <section className="pt-40 md:pt-48 pb-24 px-6 md:px-24">
        <div className="max-w-4xl mb-16 md:mb-24">
          <h1 className="display-lg text-5xl md:text-8xl text-primary mb-8 italic">
            The Botanical <br />
            <span className="not-italic font-bold text-secondary">Basket.</span>
          </h1>
          <p className="text-on-surface-variant text-lg leading-relaxed opacity-80 italic max-w-xl">
            Review your curated selection from Dry Bloom Foods before sending your order via WhatsApp.
          </p>
        </div>

        {!isReady ? (
          <div className="bg-surface-container-low p-12 rounded-[48px] ambient-shadow text-center">
            <p className="title-sm text-secondary text-xs">Loading your basket...</p>
          </div>
        ) : items.length === 0 ? (
          <div className="bg-surface-container-low p-12 md:p-20 rounded-[48px] md:rounded-[60px] ambient-shadow text-center max-w-2xl">
            <h2 className="headline-md text-3xl text-primary mb-4 italic">Your basket is empty</h2>
            <p className="text-on-surface-variant text-sm leading-relaxed mb-10 opacity-80">
              Explore our current selection of 100g packs and add items to begin your order.
            </p>
            <Link
              href="/shop"
              className="inline-block signature-gradient text-white px-10 py-4 rounded-2xl title-sm text-[10px] font-bold tracking-[0.2em] ambient-shadow hover:scale-[1.02] transition-transform"
            >
              Browse Shop
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Items List */}
            <div className="lg:col-span-7 space-y-8">
              {items.map((item) => (
                <CartItemRow
                  key={item.id}
                  item={item}
                  onDecrease={() => updateQuantity(item.id, item.quantity - 1)}
                  onIncrease={() => updateQuantity(item.id, item.quantity + 1)}
                  onRemove={() => removeFromCart(item.id)}
                />
              ))}

              <div className="pt-6 flex flex-wrap justify-between items-center gap-6">
                <Link
                  href="/shop"
                  className="title-sm text-secondary text-xs uppercase tracking-widest flex items-center gap-3 hover:gap-5 transition-all"
                >
                  <span>←</span> Continue Shopping
                </Link>

                <button
                  type="button"
                  onClick={() => {
                    clearCart();
                    setIsCheckoutOpen(false);
                    setWhatsappUrl(null);
                  }}
                  className="title-sm text-[10px] text-on-surface-variant opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
                >
                  Clear Basket
                </button>
              </div>
            </div>

            {/* Summary & Checkout Section */}
            <div className="lg:col-span-5 bg-surface-container-low p-8 md:p-12 rounded-[40px] md:rounded-[60px] ambient-shadow">
              <h2 className="headline-md text-3xl text-primary mb-4 italic">Order Summary</h2>
              <p className="text-on-surface-variant text-xs leading-loose mb-6 opacity-80 italic">
                Product availability, delivery options, charges, and payment details will be
                confirmed directly by Dry Bloom Foods via WhatsApp.
              </p>

              {/* Compact Order Line Summary */}
              <div className="space-y-3 mb-6 border-t border-primary/10 pt-5">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between items-baseline gap-4 text-xs text-on-surface-variant"
                  >
                    <span>
                      {item.name} ({item.weight}) × {item.quantity}
                    </span>
                    <span className="font-medium text-primary shrink-0">
                      {formatLkr(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-3 mb-8 border-t border-primary/10 pt-5">
                <div className="flex justify-between text-on-surface-variant text-sm">
                  <span>Total Items</span>
                  <span>{cartCount}</span>
                </div>
                <div className="flex justify-between text-primary font-bold text-lg">
                  <span>Subtotal</span>
                  <span>{formatLkr(subtotal)}</span>
                </div>
                <div className="flex justify-between text-secondary text-xs">
                  <span>Delivery &amp; Payment</span>
                  <span className="italic">Confirmed via WhatsApp</span>
                </div>
              </div>

              {!isCheckoutOpen ? (
                <button
                  type="button"
                  onClick={() => setIsCheckoutOpen(true)}
                  className="w-full signature-gradient text-white py-5 px-6 rounded-2xl font-bold uppercase tracking-[0.2em] text-[10px] ambient-shadow hover:scale-[1.01] transition-transform cursor-pointer"
                >
                  Proceed to Checkout
                </button>
              ) : (
                <form onSubmit={handleCheckoutSubmit} noValidate className="space-y-6 border-t border-primary/10 pt-6">
                  <div className="flex justify-between items-center">
                    <h3 className="title-sm text-xs text-primary font-bold tracking-[0.15em]">
                      Delivery Details
                    </h3>
                    <button
                      type="button"
                      onClick={() => {
                        setIsCheckoutOpen(false);
                        setErrors({});
                      }}
                      className="text-[11px] text-on-surface-variant underline underline-offset-4 hover:text-primary cursor-pointer"
                    >
                      Hide
                    </button>
                  </div>

                  {/* Full Name */}
                  <div className="space-y-2">
                    <label
                      htmlFor="checkout-name"
                      className="block title-sm text-[10px] text-primary font-bold tracking-widest opacity-70"
                    >
                      Full Name *
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Your full name"
                      className="w-full minimalist-input py-2.5 text-sm text-on-surface"
                    />
                    {errors.name && (
                      <p className="text-xs text-red-700" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Mobile Phone */}
                  <div className="space-y-2">
                    <label
                      htmlFor="checkout-phone"
                      className="block title-sm text-[10px] text-primary font-bold tracking-widest opacity-70"
                    >
                      Mobile Phone Number *
                    </label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="07X XXX XXXX or +94 7X XXX XXXX"
                      className="w-full minimalist-input py-2.5 text-sm text-on-surface"
                    />
                    {errors.phone && (
                      <p className="text-xs text-red-700" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Delivery Address */}
                  <div className="space-y-2">
                    <label
                      htmlFor="checkout-address"
                      className="block title-sm text-[10px] text-primary font-bold tracking-widest opacity-70"
                    >
                      Delivery Address *
                    </label>
                    <textarea
                      id="checkout-address"
                      required
                      rows={3}
                      value={address}
                      onChange={(e) => {
                        setAddress(e.target.value);
                        if (errors.address) setErrors((prev) => ({ ...prev, address: undefined }));
                      }}
                      placeholder="House/Apt, Street, Town/City"
                      className="w-full minimalist-input py-2.5 text-sm text-on-surface resize-y"
                    />
                    {errors.address && (
                      <p className="text-xs text-red-700" role="alert">
                        {errors.address}
                      </p>
                    )}
                  </div>

                  {/* Optional Note */}
                  <div className="space-y-2">
                    <label
                      htmlFor="checkout-note"
                      className="block title-sm text-[10px] text-primary font-bold tracking-widest opacity-70"
                    >
                      Additional Order Note (Optional)
                    </label>
                    <textarea
                      id="checkout-note"
                      rows={2}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Preferred delivery time or landmark (optional)"
                      className="w-full minimalist-input py-2.5 text-sm text-on-surface resize-y"
                    />
                  </div>

                  {/* Customer Review Preview */}
                  {(name.trim() || phone.trim() || address.trim()) && (
                    <div className="bg-surface/70 rounded-2xl p-4 text-xs text-on-surface-variant space-y-1">
                      <p className="title-sm text-[10px] text-secondary font-bold mb-1">
                        Order Details Preview
                      </p>
                      {name.trim() && <p>Name: {name.trim()}</p>}
                      {phone.trim() && <p>Phone: {phone.trim()}</p>}
                      {address.trim() && <p>Address: {address.trim()}</p>}
                      <p>Subtotal: {formatLkr(subtotal)} (Delivery fee to be confirmed)</p>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full signature-gradient text-white py-5 px-6 rounded-2xl font-bold uppercase tracking-[0.2em] text-[10px] ambient-shadow hover:scale-[1.01] transition-transform flex items-center justify-center gap-3 cursor-pointer"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
                    </svg>
                    Send Order via WhatsApp
                  </button>

                  {whatsappUrl && (
                    <div className="bg-surface rounded-2xl p-4 text-xs text-on-surface space-y-2 border border-secondary/20">
                      <p className="leading-relaxed">
                        WhatsApp will open with your order details. Please review the message and
                        press Send to contact Dry Bloom Foods.
                      </p>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block text-secondary font-semibold underline underline-offset-4 hover:text-primary"
                      >
                        Open WhatsApp manually if it did not launch →
                      </a>
                    </div>
                  )}
                </form>
              )}
            </div>
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}

function CartItemRow({
  item,
  onDecrease,
  onIncrease,
  onRemove,
}: {
  item: CartItemType;
  onDecrease: () => void;
  onIncrease: () => void;
  onRemove: () => void;
}) {
  const isAtMinQuantity = item.quantity <= 1;
  const isAtMaxStock = item.quantity >= item.stock;

  return (
    <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 items-start sm:items-center bg-surface-container-highest/40 p-6 md:p-8 rounded-[32px] md:rounded-[40px] ambient-shadow">
      <div className="relative w-24 h-24 md:w-32 md:h-32 shrink-0 rounded-[24px] overflow-hidden bg-surface-container-highest flex items-center justify-center">
        {item.image ? (
          <Image src={item.image} alt={`${item.name} ${item.weight}`} fill className="object-cover" />
        ) : (
          <div className="text-center px-2">
            <span className="font-serif italic text-base text-primary/80 block">{item.name}</span>
            <span className="text-[10px] text-secondary uppercase tracking-widest">{item.weight}</span>
          </div>
        )}
      </div>

      <div className="flex-1 w-full">
        <div className="flex justify-between items-start gap-4 mb-1">
          <h3 className="headline-md text-2xl text-primary italic">{item.name}</h3>
          <button
            type="button"
            onClick={onRemove}
            aria-label={`Remove ${item.name} from basket`}
            className="p-2 text-primary/50 hover:text-primary transition-colors cursor-pointer"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <p className="title-sm text-secondary text-[10px] uppercase tracking-widest font-bold opacity-70 mb-4">
          {item.weight} • Unit price: {formatLkr(item.price)}
        </p>

        <div className="flex flex-wrap justify-between items-center gap-4">
          <div className="flex items-center gap-4 glass px-4 py-2 rounded-xl">
            <button
              type="button"
              onClick={onDecrease}
              disabled={isAtMinQuantity}
              aria-label={`Decrease quantity of ${item.name}`}
              className={`text-primary px-1 font-bold ${
                isAtMinQuantity
                  ? "opacity-20 cursor-not-allowed"
                  : "opacity-70 hover:opacity-100 cursor-pointer"
              }`}
            >
              −
            </button>
            <span className="text-xs font-bold w-6 text-center">{item.quantity}</span>
            <button
              type="button"
              onClick={onIncrease}
              disabled={isAtMaxStock}
              aria-label={`Increase quantity of ${item.name}`}
              className={`text-primary px-1 font-bold ${
                isAtMaxStock
                  ? "opacity-20 cursor-not-allowed"
                  : "opacity-70 hover:opacity-100 cursor-pointer"
              }`}
            >
              +
            </button>
          </div>

          <span className="text-lg font-bold text-primary">
            {formatLkr(item.price * item.quantity)}
          </span>
        </div>

        {isAtMaxStock && (
          <p className="text-[10px] text-secondary mt-2">
            Maximum quantity reached for this item.
          </p>
        )}
      </div>
    </div>
  );
}
