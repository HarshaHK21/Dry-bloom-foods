import Link from "next/link";
import { DRY_BLOOM_WHATSAPP_NUMBER } from "@/src/lib/whatsapp";

export default function Footer() {
  return (
    <footer className="bg-primary text-white pt-24 md:pt-32 pb-16 px-6 md:px-24">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 mb-16">
        <div className="md:col-span-5">
          <h3 className="headline-md text-3xl mb-6 italic">Dry Bloom Foods</h3>
          <p className="text-white/60 max-w-sm text-sm leading-relaxed mb-6">
            Based in Kithulhitiyawa, Dambulla, Sri Lanka. Browse our 100g packs online and confirm
            availability, delivery, and payment details directly via WhatsApp.
          </p>
          <a
            href={`https://wa.me/${DRY_BLOOM_WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 title-sm text-[10px] text-secondary font-bold tracking-[0.2em] hover:text-white transition-colors"
          >
            WhatsApp: +94 763 559 619 →
          </a>
        </div>

        <div className="md:col-span-3">
          <h4 className="title-sm text-white/40 mb-6 text-xs">Navigation</h4>
          <ul className="space-y-3 text-white/80 text-sm">
            <li>
              <Link href="/" className="hover:text-secondary transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link href="/shop" className="hover:text-secondary transition-colors">
                Shop
              </Link>
            </li>
            <li>
              <Link href="/cart" className="hover:text-secondary transition-colors">
                Basket
              </Link>
            </li>
            <li>
              <Link href="/story" className="hover:text-secondary transition-colors">
                Our Story
              </Link>
            </li>
            <li>
              <Link href="/wholesale" className="hover:text-secondary transition-colors">
                Wholesale
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-secondary transition-colors">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <h4 className="title-sm text-white/40 mb-6 text-xs">Store Details</h4>
          <ul className="space-y-4 text-white/80 text-sm leading-relaxed">
            <li>
              <span className="block text-[10px] text-white/40 uppercase tracking-widest mb-1">
                Location
              </span>
              Kithulhitiyawa, Dambulla, Sri Lanka
            </li>
            <li>
              <span className="block text-[10px] text-white/40 uppercase tracking-widest mb-1">
                WhatsApp Orders
              </span>
              +94 763 559 619
            </li>
            <li>
              <span className="block text-[10px] text-white/40 uppercase tracking-widest mb-1">
                Ordering &amp; Delivery
              </span>
              Delivery options, charges, and payment arrangements are confirmed via WhatsApp
            </li>
          </ul>
        </div>
      </div>

      <div className="pt-10 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] tracking-[0.2em] text-white/40 uppercase">
        <p>© 2026 Dry Bloom Foods</p>
        <p>Kithulhitiyawa, Dambulla, Sri Lanka</p>
        <a
          href="https://www.facebook.com/share/1A7xc47K8s/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-secondary transition-colors"
        >
          Facebook
        </a>
      </div>
    </footer>
  );
}
