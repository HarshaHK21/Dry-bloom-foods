import Image from "next/image";
import Link from "next/link";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import Footer from "./components/Footer";
import { PRODUCTS } from "@/src/data/products";
import { DRY_BLOOM_WHATSAPP_NUMBER } from "@/src/lib/whatsapp";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* SECTION 1: HERO */}
      <section className="relative min-h-[85vh] md:min-h-screen flex flex-col justify-center px-6 md:px-24 pt-32 pb-20 overflow-hidden">
        <div className="z-10 max-w-2xl">
          <p className="title-sm text-secondary text-xs mb-6 tracking-[0.2em]">
            Kithulhitiyawa, Dambulla • Sri Lanka
          </p>
          <h1 className="display-lg text-5xl sm:text-7xl md:text-[7.5rem] leading-[0.95] mb-8 md:mb-10 text-primary">
            Nature&apos;s <br />
            Purest <br />
            <span className="italic">Essence.</span>
          </h1>
          <p className="text-on-surface-variant max-w-lg leading-relaxed text-base md:text-lg mb-10">
            Dry Bloom Foods offers Murunga, Karapincha, and Polpala in 100g packs. Browse our
            selection below, build your basket, and send your order inquiry directly via WhatsApp.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/shop"
              className="signature-gradient text-white px-8 md:px-10 py-4 rounded-xl font-medium ambient-shadow uppercase tracking-widest text-xs hover:scale-[1.02] transition-transform"
            >
              Shop Now
            </Link>
            <a
              href={`https://wa.me/${DRY_BLOOM_WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="glass text-primary px-8 md:px-10 py-4 rounded-xl font-medium ghost-border uppercase tracking-widest text-xs hover:text-secondary transition-colors"
            >
              WhatsApp Us
            </a>
          </div>
        </div>

        {/* Editorial Backdrop Image (Desktop) */}
        <div className="hidden lg:block absolute right-[-8%] top-[14%] w-[52%] aspect-[4/5] z-0 rounded-l-[120px] overflow-hidden ambient-shadow">
          <Image
            src="/hero.png"
            alt="Dry Bloom Foods botanical showcase"
            fill
            className="object-cover"
            priority
          />
        </div>
      </section>

      {/* SECTION 2: VERIFIED PRODUCT CATALOG */}
      <section className="py-24 md:py-36 px-6 md:px-24 bg-surface-container-low">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div className="max-w-2xl">
            <p className="title-sm text-secondary text-xs mb-4">Current Selection</p>
            <h2 className="headline-md text-4xl md:text-5xl text-primary leading-tight">
              Available 100g Packs
            </h2>
          </div>
          <Link
            href="/shop"
            className="title-sm text-xs text-secondary border-b border-secondary/30 pb-1 hover:text-primary transition-colors"
          >
            View Full Shop →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* SECTION 3: HOW ORDERING WORKS */}
      <section className="py-24 md:py-36 px-6 md:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7">
            <p className="title-sm text-secondary mb-4 text-xs">How Ordering Works</p>
            <h2 className="headline-md text-3xl md:text-4xl text-primary font-bold mb-12">
              Build your basket and confirm directly on WhatsApp
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
              <InfoItem
                title="1. Choose Your Packs"
                desc="Add your preferred quantities of Murunga, Karapincha, or Polpala (100g packs) to your basket."
              />
              <InfoItem
                title="2. Share Delivery Details"
                desc="Enter your name, mobile number, and delivery address in the basket checkout form."
              />
              <InfoItem
                title="3. Confirm via WhatsApp"
                desc="Your order draft opens in WhatsApp (+94 763 559 619) so you can review and send it directly."
              />
              <InfoItem
                title="4. Delivery & Payment"
                desc="Product availability, delivery options, charges, and payment arrangements are confirmed directly with you on WhatsApp."
              />
            </div>
          </div>

          <div className="lg:col-span-5 bg-surface-container rounded-[48px] md:rounded-[64px] p-10 md:p-12 ambient-shadow flex flex-col justify-between gap-8">
            <div>
              <p className="title-sm text-secondary text-[10px] mb-4">Direct Support</p>
              <p className="font-serif italic text-2xl md:text-3xl text-primary leading-relaxed">
                Questions about stock, delivery options, or payment methods?
              </p>
            </div>
            <div className="space-y-4">
              <a
                href={`https://wa.me/${DRY_BLOOM_WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center signature-gradient text-white py-4 px-6 rounded-2xl title-sm text-[10px] font-bold tracking-[0.2em] ambient-shadow hover:scale-[1.01] transition-transform"
              >
                Message on WhatsApp
              </a>
              <Link
                href="/cart"
                className="block text-center text-xs text-primary underline underline-offset-4 hover:text-secondary transition-colors"
              >
                Go to Basket
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function InfoItem({ title, desc }: { title: string; desc: string }) {
  return (
    <div>
      <h3 className="title-sm text-primary mb-3 text-sm font-bold tracking-[0.15em]">{title}</h3>
      <p className="text-on-surface-variant leading-relaxed opacity-85 text-sm">{desc}</p>
    </div>
  );
}
