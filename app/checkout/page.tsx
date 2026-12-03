import type { Metadata } from "next";
import { CheckoutView } from "@/components/CheckoutView";

export const metadata: Metadata = {
  title: "Završetak porudžbine",
  description: "Demonstracioni checkout: unesite podatke za dostavu. Plaćanje ne postoji i ništa se ne šalje.",
  robots: { index: false },
};

export default function CheckoutPage() {
  return (
    <section className="max-w-[1280px] mx-auto w-full px-5 md:px-page-margin py-12 md:py-section">
      <span className="font-label text-label-sm uppercase text-light-secondary tracking-widest">Korak 2 od 2</span>
      <h1 className="font-display text-display-md-mobile md:text-display-md mt-1 mb-gutter-xl">Završetak porudžbine</h1>
      <CheckoutView />
    </section>
  );
}
