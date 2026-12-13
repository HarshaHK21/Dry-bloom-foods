import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { DRY_BLOOM_WHATSAPP_NUMBER } from "@/src/lib/whatsapp";

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      <section className="pt-40 md:pt-48 pb-24 px-6 md:px-24">
        <div className="max-w-4xl mb-16">
          <p className="title-sm text-secondary mb-6 text-xs font-bold uppercase tracking-[0.2em]">
            Contact Us
          </p>
          <h1 className="display-lg text-5xl md:text-8xl leading-[0.95] text-primary mb-10 italic">
            Get in <br />
            <span className="not-italic font-bold">Touch.</span>
          </h1>
          <p className="text-on-surface-variant text-lg leading-relaxed opacity-85 max-w-xl">
            For product availability, delivery options, charges, or wholesale inquiries, contact Dry
            Bloom Foods directly via WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl">
          <div className="bg-surface-container-low p-10 rounded-[40px] ambient-shadow space-y-8">
            <ContactItem label="WhatsApp" value="+94 763 559 619" />
            <ContactItem label="Location" value="Kithulhitiyawa, Dambulla, Sri Lanka" />
          </div>

          <div className="bg-surface-container p-10 rounded-[40px] ambient-shadow flex flex-col justify-between gap-8">
            <div>
              <h2 className="headline-md text-3xl text-primary mb-4 italic">
                Message on WhatsApp
              </h2>
              <p className="text-on-surface-variant text-sm leading-relaxed opacity-85">
                WhatsApp is our active channel for order confirmations, delivery inquiries, and
                customer support.
              </p>
            </div>
            <a
              href={`https://wa.me/${DRY_BLOOM_WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center signature-gradient text-white py-5 px-6 rounded-2xl font-bold uppercase tracking-[0.2em] text-[10px] ambient-shadow hover:scale-[1.01] transition-transform"
            >
              Open WhatsApp Chat
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function ContactItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <span className="title-sm text-[10px] text-secondary font-bold uppercase tracking-widest block mb-2">
        {label}
      </span>
      <span className="text-lg md:text-xl text-primary font-serif italic">{value}</span>
    </div>
  );
}
