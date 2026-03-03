import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/Providers";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Dry Bloom Foods - Nature's Candy",
  description: "Premium Dehydrated Sri Lankan Produce. No Added Sugar. 100% Natural.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Navbar />
          {children}
          <footer className="footer">
            <div className="container footer-content">
              <div className="footer-info">
                <h3>Dry Bloom Foods</h3>
                <p>Gaurawa Sewana, Kithulhitiyawa, Dambulla, Sri Lanka</p>
                <p>Contact: 0763559619</p>
              </div>
              <div className="footer-links">
                <p>© 2026 Dry Bloom Foods. All rights reserved.</p>
              </div>
            </div>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
