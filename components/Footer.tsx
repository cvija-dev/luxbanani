import Link from "next/link";
import { site } from "@/data/site";

const linkCls = "font-body text-body-md text-dark-on-surface-variant hover:text-light-on-primary transition-colors";

export function Footer() {
  return (
    <footer className="bg-light-primary text-light-on-primary border-t border-dark-outline-variant">
      <div className="max-w-[1280px] mx-auto px-5 md:px-page-margin py-12 md:py-section grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
        <div className="md:col-span-5 flex flex-col gap-gutter-md">
          <span className="font-headline text-headline-md tracking-wider text-light-on-primary">{site.name}</span>
          <p className="font-body text-body-md text-dark-on-surface-variant max-w-sm">
            Pronađite svoj prepoznatljivi miris. Moderna luksuzna parfimerija koja spaja kultne i niche parfeme za
            mlade koji miris nose kao deo svog identiteta.
          </p>
          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
            {site.social.map((s, i) => (
              <span key={s.label} className="flex items-center gap-gutter-md">
                {i > 0 && <span className="text-dark-outline" aria-hidden>·</span>}
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-label text-label-sm uppercase text-dark-secondary hover:text-light-on-primary transition-colors"
                >
                  {s.label}
                </a>
              </span>
            ))}
          </div>
        </div>
        <nav aria-label="Kolekcije" className="md:col-span-3 flex flex-col gap-gutter-sm">
          <span className="font-label text-label-sm uppercase text-dark-secondary mb-1">Kolekcije</span>
          <Link href="/shop" className={linkCls}>Svi parfemi</Link>
          <Link href="/men" className={linkCls}>Muški parfemi</Link>
          <Link href="/women" className={linkCls}>Ženski parfemi</Link>
          <Link href="/find-your-scent" className={linkCls}>Pronađi svoj miris</Link>
        </nav>
        <nav aria-label="Kuća i podrška" className="md:col-span-4 flex flex-col gap-gutter-sm">
          <span className="font-label text-label-sm uppercase text-dark-secondary mb-1">Kuća i podrška</span>
          <Link href="/contact" className={linkCls}>Naša priča</Link>
          <Link href="/contact#contact" className={linkCls}>Kontaktirajte nas</Link>
          <Link href="/cart" className={linkCls}>Korpa</Link>
          <a href={`mailto:${site.email}`} className="font-mono text-mono-md text-dark-secondary pt-gutter-xs hover:text-light-on-primary transition-colors">
            {site.email}
          </a>
        </nav>
      </div>
      <div className="border-t border-dark-outline-variant py-gutter-lg px-5 md:px-page-margin">
        <div className="max-w-[1280px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-gutter-sm text-center sm:text-left">
          <span className="font-body text-body-md text-dark-outline">© 2026 LUX BANANI. Sva prava zadržana.</span>
          <span className="font-label text-label-sm uppercase text-dark-outline">
            Demonstracija — kupovina je simulirana, plaćanje ne postoji
          </span>
        </div>
      </div>
    </footer>
  );
}
