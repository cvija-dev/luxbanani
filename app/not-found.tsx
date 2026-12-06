import Link from "next/link";
import { btnPrimary } from "@/lib/styles";

export default function NotFound() {
  return (
    <section className="max-w-[1280px] mx-auto w-full px-5 md:px-page-margin py-section text-center flex flex-col items-center gap-gutter-lg">
      <span className="font-label text-label-sm uppercase text-light-secondary">Greška 404</span>
      <h1 className="font-display text-display-md-mobile md:text-display-md">Stranica nije pronađena</h1>
      <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">Link koji ste otvorili ne postoji ili je proizvod uklonjen.</p>
      <Link href="/shop" className={btnPrimary}>Nazad u prodavnicu</Link>
    </section>
  );
}
