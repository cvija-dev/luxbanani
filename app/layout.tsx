import type { Metadata, Viewport } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartToast } from "@/components/CartToast";
import { site } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "LUX BANANI — Pronađite svoj prepoznatljivi miris",
    template: "%s — LUX BANANI",
  },
  description: site.description,
  openGraph: { title: "LUX BANANI", description: site.description, type: "website", locale: "sr_RS" },
};

export const viewport: Viewport = { themeColor: "#FCF9F4" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..700;1,400..600&family=Raleway:wght@300;400;500;600;700&family=Spline+Sans+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-light-surface text-light-on-surface font-body antialiased">
        <CartProvider>
          <div className="min-h-screen flex flex-col">
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 bg-light-primary text-light-on-primary px-4 py-2"
            >
              Preskoči na sadržaj
            </a>
            <AnnouncementBar />
            <Header />
            <main id="main" className="flex-1 flex flex-col">
              {children}
            </main>
            <Footer />
            <CartToast />
          </div>
        </CartProvider>
      </body>
    </html>
  );
}
