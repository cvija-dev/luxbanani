"use client";

import { useState } from "react";
import { isEmail } from "@/lib/validation";
import { btnGold } from "@/lib/styles";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "done">("idle");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isEmail(email)) return setStatus("error");
    // Demonstracija: ništa se ne šalje i ne čuva.
    setStatus("done");
    setEmail("");
  }

  return (
    <section aria-labelledby="newsletter-title" className="max-w-[1280px] mx-auto w-full px-5 md:px-page-margin pb-12 md:pb-section">
      <div className="border border-light-outline-variant bg-light-surface-container-lowest rounded-sm p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6 flex flex-col gap-gutter-sm">
          <span className="font-label text-label-sm uppercase text-light-secondary">Pretplata</span>
          <h2 id="newsletter-title" className="font-display text-display-md-mobile md:text-display-md">Prvi saznajte za nove mirise</h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Ostavite imejl za novosti kolekcije. Ovo je demonstracija — adresa se nigde ne šalje niti čuva.
          </p>
        </div>
        <form onSubmit={onSubmit} noValidate className="lg:col-span-6 flex flex-col gap-gutter-sm">
          <div className="flex flex-col sm:flex-row gap-gutter-md">
            <label className="flex-1">
              <span className="sr-only">Imejl adresa</span>
              <input
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setStatus("idle"); }}
                placeholder="ana@primer.rs"
                aria-invalid={status === "error"}
                aria-describedby="newsletter-msg"
                className="w-full bg-light-surface border border-light-outline-variant rounded-sm px-gutter-md py-3 font-body text-body-md focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
              />
            </label>
            <button type="submit" className={`${btnGold} !bg-light-primary !text-light-on-primary hover:!bg-light-primary-container`}>Pretplati me</button>
          </div>
          <p id="newsletter-msg" role="status" className={`font-body text-body-md min-h-[22px] ${status === "error" ? "text-error" : "text-light-secondary"}`}>
            {status === "error" && "Unesite ispravnu imejl adresu."}
            {status === "done" && "Hvala — pretplata je simulirana, ništa nije sačuvano."}
          </p>
        </form>
      </div>
    </section>
  );
}
