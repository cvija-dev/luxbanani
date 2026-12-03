import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ProductCatalog } from "@/components/ProductCatalog";
import { getProductsByGender } from "@/data/products";
import { images, imageAlts } from "@/data/images";
import { btnGold } from "@/lib/styles";

export const metadata: Metadata = {
  title: "Muški parfemi",
  description: "Muška kolekcija LUX BANANI: Dior Sauvage, Versace Eros, YSL Y i Acqua di Giò. Tamno drvo, sveži citrusi i dimni mineralni akordi.",
};

export default function MenPage() {
  return (
    <div className="flex-1 bg-dark-surface text-dark-on-surface">
      <section className="border-b border-dark-outline-variant bg-dark-surface-container-lowest">
        <div className="max-w-[1280px] mx-auto w-full px-5 md:px-page-margin py-12 md:py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col items-start gap-gutter-lg">
            <span className="font-label text-label-sm uppercase text-dark-secondary tracking-widest">Muška kolekcija</span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-dark-on-surface text-balance">Ostavite utisak bez ijedne reči.</h1>
            <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
              Tamno drvo, sveži citrusi i dimni mineralni akordi stvoreni za moderno samopouzdanje — od dnevnog stila do večernjih izlazaka.
            </p>
            <Link href="#mens-icons" className={btnGold}>Istraži ikone</Link>
          </div>
          <div className="lg:col-span-6">
            <div className="relative rounded-sm overflow-hidden border border-dark-outline-variant aspect-[16/10]">
              <Image src={images.menHero} alt={imageAlts.menHero} fill priority sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>
      <section id="mens-icons" className="max-w-[1280px] mx-auto w-full px-5 md:px-page-margin py-12 md:py-section scroll-mt-24">
        <div className="mb-gutter-xl">
          <span className="font-label text-label-sm uppercase text-dark-secondary">Kultni potpisi</span>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-dark-on-surface mt-1">Muški stubovi mirisa</h2>
        </div>
        <ProductCatalog products={getProductsByGender("men")} theme="dark" layout="horizontal" />
      </section>
    </div>
  );
}
