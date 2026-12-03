import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ProductCatalog } from "@/components/ProductCatalog";
import { getProductsByGender } from "@/data/products";
import { images, imageAlts } from "@/data/images";
import { btnPrimary } from "@/lib/styles";

export const metadata: Metadata = {
  title: "Ženski parfemi",
  description: "Ženska kolekcija LUX BANANI: YSL Libre, Dior J'adore, Valentino Born in Roma i La Vie Est Belle. Cvet narandže, damaskinska ruža i burbon vanila.",
};

export default function WomenPage() {
  return (
    <>
      <section className="border-b border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-[1280px] mx-auto w-full px-5 md:px-page-margin py-12 md:py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col items-start gap-gutter-lg">
            <span className="font-label text-label-sm uppercase text-light-secondary tracking-widest">Ženska kolekcija</span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">Blistavi cvetovi, izvajani u zlatu.</h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Moderna ženstvenost izražena kroz cvet narandže, damaskinsku ružu i baršunastu burbon vanilu — nezaboravna od jutarnjeg espresa do ponoći.
            </p>
            <Link href="#womens-icons" className={btnPrimary}>Istraži kolekciju</Link>
          </div>
          <div className="lg:col-span-6">
            <div className="relative rounded-sm overflow-hidden border border-light-outline-variant aspect-[16/10]">
              <Image src={images.womenHero} alt={imageAlts.womenHero} fill priority sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>
      <section id="womens-icons" className="max-w-[1280px] mx-auto w-full px-5 md:px-page-margin py-12 md:py-section scroll-mt-24">
        <div className="mb-gutter-xl">
          <span className="font-label text-label-sm uppercase text-light-secondary">Kultni potpisi</span>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface mt-1">Izrazi moderne elegancije</h2>
        </div>
        <ProductCatalog products={getProductsByGender("women")} layout="horizontal" />
      </section>
    </>
  );
}
