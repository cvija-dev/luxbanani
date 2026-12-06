"use client";

import { btnPrimary } from "@/lib/styles";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="max-w-[1280px] mx-auto w-full px-5 md:px-page-margin py-section text-center flex flex-col items-center gap-gutter-lg">
      <h1 className="font-display text-display-md-mobile md:text-display-md">Došlo je do greške</h1>
      <p className="font-body text-body-lg text-light-on-surface-variant">Nešto nije u redu. Pokušajte ponovo.</p>
      <button type="button" onClick={reset} className={btnPrimary}>Pokušaj ponovo</button>
    </section>
  );
}
