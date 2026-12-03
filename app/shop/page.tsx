import type { Metadata } from "next";
import { ProductCatalog } from "@/components/ProductCatalog";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Prodavnica — svi parfemi",
  description: "Pregledajte sve LUX BANANI parfeme: muške, ženske i uniseks mirise. Filtrirajte po brendu, porodici i ceni.",
};

export default function ShopPage() {
  return (
    <>
      <section className="border-b border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-[1280px] mx-auto w-full px-5 md:px-page-margin py-12 md:py-section">
          <span className="font-label text-label-sm uppercase text-light-secondary tracking-widest">Prodavnica</span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg mt-2 text-balance">Svi parfemi</h1>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose mt-gutter-md text-pretty">
            Kultni dizajnerski potpisi i naše autorske kompozicije na jednom mestu.
          </p>
        </div>
      </section>
      <section className="max-w-[1280px] mx-auto w-full px-5 md:px-page-margin py-12 md:py-section">
        <ProductCatalog products={products} showGender />
      </section>
    </>
  );
}
