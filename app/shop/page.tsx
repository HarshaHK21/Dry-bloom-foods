import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";
import { PRODUCTS } from "@/src/data/products";

export default function ShopPage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* 1. SHOP HERO & INTRO */}
      <section className="pt-40 md:pt-48 pb-24 px-6 md:px-24">
        <div className="max-w-4xl mb-16 md:mb-24">
          <h1 className="display-lg text-5xl md:text-8xl text-primary mb-10 md:mb-12 italic">
            Dry Bloom <br />
            <span className="not-italic font-bold">Storefront.</span>
          </h1>
          <p className="text-on-surface-variant text-lg leading-relaxed max-w-2xl opacity-80">
            Browse our current selection of 100g packs from Kithulhitiyawa, Dambulla.
            Add items to your basket and submit your order via WhatsApp.
          </p>
        </div>

        {/* Simple Non-Interactive Catalog Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-surface-container-low px-8 md:px-10 py-6 rounded-2xl mb-16 ambient-shadow gap-4">
          <p className="title-sm text-secondary text-xs">Dry Bloom Collection</p>
          <p className="text-[10px] tracking-widest text-on-surface-variant uppercase">
            Showing {PRODUCTS.length} available {PRODUCTS.length === 1 ? "product" : "products"}
          </p>
        </div>

        {/* PRODUCT GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
