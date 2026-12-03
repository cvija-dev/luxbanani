import type { Metadata } from "next";
import Image from "next/image";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { images, imageAlts } from "@/data/images";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "O nama i kontakt",
  description: "Upoznajte LUX BANANI — miris kao lična arhitektura — i kontaktirajte naš tim za savete o parfemima.",
};

export default function ContactPage() {
  return (
    <>
      <section className="max-w-[1280px] mx-auto w-full px-5 md:px-page-margin py-12 md:py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/5] sm:aspect-[4/3] rounded-sm overflow-hidden border border-light-outline-variant">
              <Image src={images.aboutInterior} alt={imageAlts.aboutInterior} fill priority sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
            </div>
          </div>
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <span className="font-label text-label-sm uppercase text-light-secondary tracking-widest">Naša priča</span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-balance">Miris kao lična arhitektura.</h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              LUX BANANI je osnovan sa jednostavnim uverenjem: izbor parfema ne treba da bude zbunjujući ili bezličan. Za novu generaciju muškaraca i žena koji cene stil, parfem je najintimniji sloj ličnog izraza.
            </p>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Spajamo kultne dizajnerske kuće sa našim autorskim kompozicijama — uz moderno savetovanje i personalizovano profilisanje mirisa, kako biste pronašli parfem koji odražava ko ste, kako se osećate i kuda idete.
            </p>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-light-surface-container-low border-t border-light-outline-variant scroll-mt-20">
        <div className="max-w-[1280px] mx-auto w-full px-5 md:px-page-margin py-12 md:py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-5 flex flex-col gap-gutter-xl">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase text-light-secondary">Podrška</span>
              <h2 className="font-display text-display-md-mobile md:text-display-md">Kontaktirajte nas</h2>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                Imate pitanja o mirisnim notama, slojevitom nanošenju ili izboru vaše sledeće bočice? Naši stručnjaci za parfeme su tu da pomognu.
              </p>
            </div>
            <ul className="flex flex-col gap-gutter-md font-body text-body-md">
              <li className="flex items-start gap-gutter-md">
                <Mail size={18} className="text-gold mt-0.5 shrink-0" aria-hidden />
                <div>
                  <span className="font-label text-label-sm uppercase text-light-outline block">Direktan imejl</span>
                  <a href={`mailto:${site.email}`} className="font-mono text-mono-md hover:text-light-secondary">{site.email}</a>
                </div>
              </li>
              <li className="flex items-start gap-gutter-md">
                <Clock size={18} className="text-gold mt-0.5 shrink-0" aria-hidden />
                <div>
                  <span className="font-label text-label-sm uppercase text-light-outline block">Radno vreme</span>
                  {site.hours}
                </div>
              </li>
              <li className="flex items-start gap-gutter-md">
                <Phone size={18} className="text-gold mt-0.5 shrink-0" aria-hidden />
                <div>
                  <span className="font-label text-label-sm uppercase text-light-outline block">Telefon (primer)</span>
                  {site.phone}
                </div>
              </li>
              <li className="flex items-start gap-gutter-md">
                <MapPin size={18} className="text-gold mt-0.5 shrink-0" aria-hidden />
                <div>
                  <span className="font-label text-label-sm uppercase text-light-outline block">Adresa (primer)</span>
                  {site.address}
                </div>
              </li>
            </ul>
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase text-light-secondary">Pratite LUX BANANI</span>
              <div className="flex flex-wrap items-center gap-gutter-md">
                {site.social.map((s, i) => (
                  <span key={s.label} className="flex items-center gap-gutter-md">
                    {i > 0 && <span className="text-light-outline" aria-hidden>·</span>}
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="font-label text-label-lg uppercase hover:text-light-secondary transition-colors duration-state-change">{s.label}</a>
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-8 md:p-12">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
