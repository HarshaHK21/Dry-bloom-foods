import Link from "next/link";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function UnavailableFeature({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <main className="min-h-screen">
      <Navbar />
      <section className="pt-40 md:pt-48 pb-24 px-6 md:px-24">
        <div className="max-w-2xl bg-surface-container-low p-10 md:p-16 rounded-[48px] ambient-shadow space-y-6">
          <p className="title-sm text-secondary text-xs">Not Yet Available</p>
          <h1 className="display-lg text-4xl md:text-6xl text-primary italic">{title}</h1>
          <p className="text-on-surface-variant text-sm leading-relaxed opacity-85">
            {description}
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <Link
              href="/shop"
              className="signature-gradient text-white px-8 py-4 rounded-2xl title-sm text-[10px] font-bold tracking-[0.2em] ambient-shadow hover:scale-[1.02] transition-transform"
            >
              Browse Shop
            </Link>
            <Link
              href="/cart"
              className="glass text-primary px-8 py-4 rounded-2xl title-sm text-[10px] font-bold tracking-[0.2em] ghost-border hover:text-secondary transition-colors"
            >
              View Basket
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
