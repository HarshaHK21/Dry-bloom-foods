import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "./components/CartProvider";

export const metadata: Metadata = {
  title: "Dry Bloom Foods | Kithulhitiyawa, Dambulla",
  description:
    "Dry Bloom Foods — Murunga, Karapincha, and Polpala 100g packs from Kithulhitiyawa, Dambulla, Sri Lanka. Order via WhatsApp.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
