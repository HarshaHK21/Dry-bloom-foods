import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { DRY_BLOOM_WHATSAPP_NUMBER } from "@/src/lib/whatsapp";

export default function WholesalePage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      <section className="pt-40 md:pt-48 pb-24 px-6 md:px-24">
        <div className="max-w-4xl mb-16">
          <p className="title-sm text-secondary mb-6 text-xs font-bold uppercase tracking-[0.2em]">
            Bulk &amp; Retail Inquiries
          </p>
          <h1 className="display-lg text-5xl md:text-8xl text-primary mb-10">
            Wholesale <br />
            <span className="italic">Inquiries.</span>
          </h1>
          <p className="text-on-surface-variant text-lg leading-relaxed max-w-2xl opacity-85">
            Interested in larger quantities of our products? Contact us directly via WhatsApp to
            discuss current stock availability, packaging, and pricing.
          </p>
        </div>

        <div className="max-w-3xl bg-surface-container-low p-10 md:p-14 rounded-[48px] ambient-shadow space-y-6">
          <p className="title-sm text-secondary text-xs">Speak With Us Directly</p>
          <p className="text-on-surface-variant text-sm leading-loose opacity-85">
            Wholesale quantities, lead times, and delivery arrangements are handled individually
            through WhatsApp.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <a
              href={`https://wa.me/${DRY_BLOOM_WHATSAPP_NUMBER}?text=${encodeURIComponent(
                "Hello Dry Bloom Foods, I would like to inquire about wholesale orders."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="signature-gradient text-white px-8 py-4 rounded-2xl title-sm text-[10px] font-bold tracking-[0.2em] ambient-shadow hover:scale-[1.02] transition-transform"
            >
              Inquire on WhatsApp
            </a>
            <Link
              href="/contact"
              className="glass text-primary px-8 py-4 rounded-2xl title-sm text-[10px] font-bold tracking-[0.2em] ghost-border hover:text-secondary transition-colors"
            >
              Contact Details
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
