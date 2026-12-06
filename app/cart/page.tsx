import type { Metadata } from "next";
import { CartView } from "@/components/CartView";

export const metadata: Metadata = {
  title: "Korpa",
  description: "Pregledajte proizvode u korpi, promenite količine i nastavite na simulirano plaćanje.",
};

export default function CartPage() {
  return (
    <section className="max-w-[1280px] mx-auto w-full px-5 md:px-page-margin py-12 md:py-section">
      <span className="font-label text-label-sm uppercase text-light-secondary tracking-widest">Vaša porudžbina</span>
      <h1 className="font-display text-display-md-mobile md:text-display-md mt-1 mb-gutter-xl">Korpa</h1>
      <CartView />
    </section>
  );
}
