"use client";

import { ProductImage } from "@/components/ProductImage";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { AddToCartButton } from "@/components/AddToCartButton";
import { quizSteps } from "@/data/quiz";
import { recommend } from "@/lib/recommend";
import { formatPrice } from "@/lib/format";
import { genderLabel } from "@/data/labels";
import { btnPrimary, btnSecondary } from "@/lib/styles";

export function ScentQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const headingRef = useRef<HTMLHeadingElement>(null);
  const mounted = useRef(false);

  const total = quizSteps.length;
  const finished = step >= total;
  const current = quizSteps[step];

  useEffect(() => {
    // Fokus na naslov pri promeni koraka (pristupačnost), ne i pri prvom renderu.
    if (mounted.current) headingRef.current?.focus();
    mounted.current = true;
  }, [step]);

  const results = useMemo(() => (finished ? recommend(answers, 3) : []), [finished, answers]);

  function choose(optionId: string) {
    setAnswers((a) => ({ ...a, [current.id]: optionId }));
    setStep((s) => s + 1);
  }

  function restart() {
    setAnswers({});
    setStep(0);
  }

  return (
    <section id="quiz-studio" aria-label="Kviz za pronalaženje mirisa" className="max-w-[1280px] mx-auto w-full px-5 md:px-page-margin py-12 md:py-section scroll-mt-24">
      <div className="max-w-3xl mx-auto bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-8 md:p-12">
        <div className="flex items-center justify-between gap-gutter-md pb-gutter-lg mb-gutter-xl border-b border-light-outline-variant">
          <span className="font-label text-label-sm uppercase text-light-secondary" aria-live="polite">
            {finished ? "Rezultat" : `Pitanje ${step + 1} od ${total} · ${current.label}`}
          </span>
          <div className="flex items-center gap-2" aria-hidden>
            {quizSteps.map((s, i) => (
              <span key={s.id} className={`w-3 sm:w-6 h-1.5 rounded-full transition-colors duration-state-change ${i <= (finished ? total : step) ? "bg-gold" : "bg-light-outline-variant"}`} />
            ))}
          </div>
        </div>

        {!finished ? (
          <div className="flex flex-col gap-gutter-lg">
            <h2 ref={headingRef} tabIndex={-1} className="font-headline text-headline-lg text-light-on-surface focus:outline-none">
              {current.question}
            </h2>
            <div className={`grid grid-cols-1 gap-gutter-md ${current.options.length === 3 ? "" : "sm:grid-cols-2"}`}>
              {current.options.map((o) => {
                const selected = answers[current.id] === o.id;
                return (
                  <button
                    key={o.id}
                    type="button"
                    onClick={() => choose(o.id)}
                    aria-pressed={selected}
                    className={`text-left flex flex-col border rounded-sm p-gutter-lg gap-gutter-xs hover:border-gold transition-colors duration-state-change ${
                      selected ? "border-gold bg-gold-soft/40" : "bg-light-surface-container-low border-light-outline-variant"
                    }`}
                  >
                    <span className="font-label text-label-sm uppercase text-light-secondary">{o.eyebrow}</span>
                    <span className="font-headline text-headline-sm text-light-on-surface">{o.title}</span>
                    {o.description && <span className="font-body text-body-md text-light-on-surface-variant">{o.description}</span>}
                  </button>
                );
              })}
            </div>
            {step > 0 && (
              <button type="button" onClick={() => setStep((s) => s - 1)} className="self-start inline-flex items-center gap-1.5 font-label text-label-sm uppercase text-light-on-surface-variant hover:text-light-secondary">
                <ArrowLeft size={14} aria-hidden /> Nazad
              </button>
            )}
          </div>
        ) : (
          <div className="flex flex-col gap-gutter-xl">
            {results[0] && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl items-center">
                <div className="relative aspect-[3/4] rounded-sm overflow-hidden border border-light-outline-variant bg-light-surface-container">
                  <ProductImage src={results[0].product.image} alt={results[0].product.imageAlt} sizes="(min-width: 768px) 340px, 100vw" className="object-cover" />
                </div>
                <div className="flex flex-col items-start gap-gutter-md">
                  <span className="font-label text-label-sm uppercase text-light-secondary">
                    Vaš idealan izbor · {results[0].maxScore ? Math.round((results[0].score / results[0].maxScore) * 100) : 0}% podudaranja
                  </span>
                  <h2 ref={headingRef} tabIndex={-1} className="font-headline text-headline-lg focus:outline-none">{results[0].product.name}</h2>
                  <p className="font-mono text-mono-md text-light-on-surface-variant">
                    {results[0].product.brand} · {genderLabel[results[0].product.gender]} · {formatPrice(results[0].product.price)}
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">{results[0].product.shortDescription}</p>
                  <p className="font-body text-body-md"><span className="font-label text-label-sm uppercase text-light-outline">Ključne note </span><br />{results[0].product.keyNotes}</p>
                  <div className="flex flex-wrap gap-gutter-md pt-gutter-sm">
                    <AddToCartButton slug={results[0].product.slug} />
                    <Link href={`/product/${results[0].product.slug}`} className={btnSecondary}>Detalji</Link>
                  </div>
                </div>
              </div>
            )}

            {results.length > 1 && (
              <div className="border-t border-light-outline-variant pt-gutter-lg">
                <h3 className="font-headline text-headline-sm mb-gutter-md">Još preporuka za vas</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  {results.slice(1).map((r) => (
                    <li key={r.product.id} className="flex gap-gutter-md border border-light-outline-variant rounded-sm p-gutter-md bg-light-surface-container-low">
                      <div className="relative shrink-0 w-16 aspect-[3/4] rounded-sm overflow-hidden bg-light-surface-container">
                        <ProductImage src={r.product.image} alt={r.product.imageAlt} sizes="64px" className="object-cover" />
                      </div>
                      <div className="flex flex-col gap-1 min-w-0">
                        <span className="font-label text-label-sm uppercase text-light-secondary">
                          {r.maxScore ? Math.round((r.score / r.maxScore) * 100) : 0}% · {r.product.brand}
                        </span>
                        <Link href={`/product/${r.product.slug}`} className="font-headline text-title-lg hover:text-light-secondary truncate">{r.product.name}</Link>
                        <span className="font-mono text-mono-md">{formatPrice(r.product.price)}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex flex-wrap gap-gutter-md">
              <Link href="/shop" className={btnPrimary}>Pogledaj u prodavnici</Link>
              <button type="button" onClick={restart} className={btnSecondary}>Ponovi kviz</button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
