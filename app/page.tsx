import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductGrid } from "@/components/ProductGrid";
import { NewsletterSection } from "@/components/NewsletterSection";
import { getBestsellers } from "@/data/products";
import { images, imageAlts } from "@/data/images";
import { btnGold, btnPrimary, btnSecondary } from "@/lib/styles";

export default function HomePage() {
  const bestsellers = getBestsellers();

  return (
    <>
      {/* Hero */}
      <section className="border-b border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-[1280px] mx-auto w-full px-5 md:px-page-margin py-12 md:py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col items-start gap-gutter-lg">
            <span className="font-label text-label-sm uppercase text-light-secondary tracking-widest">
              LUX BANANI · Pronađite svoj prepoznatljivi miris.
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              Više od parfema. To je vaš potpis.
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Otkrijte mirise koji odgovaraju vašoj ličnosti, raspoloženju i stilu. Odabrane dizajnerske ikone i moderne
              niche kompozicije za svaki deo vašeg dana.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <Link href="/shop" className={btnPrimary}>Kupi sada</Link>
              <Link href="/find-your-scent" className={btnSecondary}>Pronađi svoj miris</Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="relative rounded-sm overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest aspect-[16/10] lg:aspect-[4/3]">
              <Image src={images.hero} alt={imageAlts.hero} fill priority sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Izdvojeno za njega i nju */}
      <section className="max-w-[1280px] mx-auto w-full px-5 md:px-page-margin py-12 md:py-section">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div>
            <span className="font-label text-label-sm uppercase text-light-secondary">Odabrane kolekcije</span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface mt-1">Izdvojeno za njega i nju</h2>
          </div>
          <Link href="/shop" className="font-label text-label-lg uppercase text-light-primary hover:text-light-secondary inline-flex items-center gap-gutter-xs transition-colors duration-state-change">
            <span>Pogledaj ceo katalog</span>
            <ArrowRight size={18} aria-hidden />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
          <Link href="/men" className="group relative rounded-sm overflow-hidden border border-dark-outline-variant bg-dark-surface text-dark-on-surface flex flex-col">
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image src={images.menCollection} alt={imageAlts.menCollection} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover group-hover:scale-105 transition-transform duration-image-zoom ease-image-zoom" />
            </div>
            <div className="p-gutter-xl flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase text-dark-secondary">Muški atelje</span>
              <h3 className="font-headline text-headline-lg">Muški parfemi</h3>
              <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                Snažne drvenaste note, svež bergamot i magnetični začini. Izdvajamo Dior Sauvage, Versace Eros, YSL Y i Acqua di Giò.
              </p>
              <span className="font-label text-label-lg uppercase text-dark-secondary inline-flex items-center gap-gutter-xs pt-gutter-sm">
                <span>Istraži muške</span>
                <ArrowRight size={18} aria-hidden />
              </span>
            </div>
          </Link>
          <Link href="/women" className="group relative rounded-sm overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface flex flex-col">
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image src={images.womenCollection} alt={imageAlts.womenCollection} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover group-hover:scale-105 transition-transform duration-image-zoom ease-image-zoom" />
            </div>
            <div className="p-gutter-xl flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase text-light-secondary">Ženska galerija</span>
              <h3 className="font-headline text-headline-lg">Ženski parfemi</h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Blistavi cvetni akordi, topla vanila i moderna elegancija. Izdvajamo YSL Libre, Dior J&apos;adore, Valentino Born in Roma i La Vie Est Belle.
              </p>
              <span className="font-label text-label-lg uppercase text-light-primary group-hover:text-light-secondary inline-flex items-center gap-gutter-xs pt-gutter-sm transition-colors duration-state-change">
                <span>Istraži ženske</span>
                <ArrowRight size={18} aria-hidden />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* Bestseleri */}
      <section className="bg-light-surface-container-low border-y border-light-outline-variant">
        <div className="max-w-[1280px] mx-auto w-full px-5 md:px-page-margin py-12 md:py-section">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
            <div>
              <span className="font-label text-label-sm uppercase text-light-secondary">Najtraženiji</span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface mt-1">Najprodavaniji parfemi</h2>
            </div>
            <Link href="/shop" className="font-label text-label-lg uppercase text-light-primary hover:text-light-secondary inline-flex items-center gap-gutter-xs transition-colors duration-state-change">
              <span>Pogledaj bestselere</span>
              <ArrowRight size={18} aria-hidden />
            </Link>
          </div>
          <ProductGrid products={bestsellers} />
        </div>
      </section>

      {/* Preporuka */}
      <section className="max-w-[1280px] mx-auto w-full px-5 md:px-page-margin py-12 md:py-section">
        <div className="bg-dark-surface text-dark-on-surface rounded-sm border border-dark-outline-variant overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 p-8 md:p-12 flex flex-col items-start gap-gutter-lg">
            <span className="font-label text-label-sm uppercase text-dark-secondary tracking-widest">Personalizovana preporuka</span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-dark-on-surface text-balance">Šta vaš miris govori o vama?</h2>
            <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
              Odgovorite na nekoliko kratkih pitanja o svom raspoloženju, stilu i omiljenim notama. Naš vodič će vas povezati sa bočicom koja postaje vaš prepoznatljivi potpis.
            </p>
            <Link href="/find-your-scent#quiz-studio" className={btnGold}>
              <span>Uradi kviz</span>
              <ArrowRight size={18} aria-hidden />
            </Link>
          </div>
          <div className="lg:col-span-6 relative h-full min-h-[300px]">
            <Image src={images.ingredients} alt={imageAlts.ingredients} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}
