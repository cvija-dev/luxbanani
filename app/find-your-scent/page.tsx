import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { ScentQuiz } from "@/components/ScentQuiz";
import { images, imageAlts } from "@/data/images";
import { btnGold } from "@/lib/styles";

export const metadata: Metadata = {
  title: "Pronađi svoj miris",
  description: "Odgovorite na deset kratkih pitanja o ličnosti, stilu, mirisnim notama, prilici, intenzitetu i budžetu i dobijte preporuku parfema.",
};

export default function FindYourScentPage() {
  return (
    <>
      <section className="border-b border-dark-outline-variant bg-dark-surface text-dark-on-surface">
        <div className="max-w-[1280px] mx-auto w-full px-5 md:px-page-margin py-12 md:py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col items-start gap-gutter-lg">
            <span className="font-label text-label-sm uppercase text-dark-secondary tracking-widest">Personalizovani mirisni profil</span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-dark-on-surface text-balance">Šta vaš miris govori o vama?</h1>
            <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
              Vaš parfem je nevidljivi potpis. Podelite svoju ličnost, dnevni ritam i omiljene note — povezaćemo vas sa bočicom koja je stvorena baš za vas.
            </p>
            <Link href="#quiz-studio" className={btnGold}>
              <span>Uradi kviz</span>
              <Sparkles size={18} aria-hidden />
            </Link>
          </div>
          <div className="lg:col-span-6">
            <div className="relative rounded-sm overflow-hidden border border-dark-outline-variant aspect-[4/3]">
              <Image src={images.quizHero} alt={imageAlts.quizHero} fill priority sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>
      <ScentQuiz />
    </>
  );
}
