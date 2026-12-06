"use client";

import { ProductImage } from "@/components/ProductImage";
import Link from "next/link";
import { useState } from "react";
import { Star } from "lucide-react";
import { AddToCartButton } from "@/components/AddToCartButton";
import { QuantitySelector } from "@/components/QuantitySelector";
import { familyLabel, genderLabel, intensityLabel } from "@/data/labels";
import { formatPrice, MAX_QTY } from "@/lib/format";
import { btnSecondary } from "@/lib/styles";
import type { Product } from "@/types/product";

function NoteRow({ title, notes }: { title: string; notes: string[] }) {
  return (
    <div className="grid grid-cols-[110px_1fr] gap-gutter-md py-gutter-md border-b border-light-outline-variant last:border-b-0">
      <dt className="font-label text-label-sm uppercase text-light-secondary pt-0.5">{title}</dt>
      <dd className="font-body text-body-md text-light-on-surface">{notes.join(" · ")}</dd>
    </div>
  );
}

export function ProductDetails({ product }: { product: Product }) {
  const [qty, setQty] = useState(1);

  return (
    <section className="max-w-[1280px] mx-auto w-full px-5 md:px-page-margin py-12 md:py-section">
      <nav aria-label="Putanja" className="mb-gutter-xl font-label text-label-sm uppercase text-light-on-surface-variant flex flex-wrap gap-2">
        <Link href="/" className="hover:text-light-secondary">Početna</Link>
        <span aria-hidden>/</span>
        <Link href="/shop" className="hover:text-light-secondary">Prodavnica</Link>
        <span aria-hidden>/</span>
        <span className="text-light-on-surface" aria-current="page">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-16">
        <div className="lg:col-span-6">
          <div className="relative aspect-[4/5] sm:aspect-square lg:aspect-[4/5] rounded-sm overflow-hidden border border-light-outline-variant bg-light-surface-container">
            <ProductImage src={product.image} alt={product.imageAlt} priority sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm uppercase text-light-secondary tracking-widest">
              {product.brand} · {genderLabel[product.gender]}
            </span>
            <h1 className="font-display text-display-md-mobile md:text-display-md text-balance">{product.name}</h1>
            <div className="flex flex-wrap items-center gap-gutter-md">
              <span className="font-mono text-title-lg tabular-nums">{formatPrice(product.price)}</span>
              <span className="font-mono text-mono-md text-light-on-surface-variant">
                {product.sizeMl} ML · {product.concentration}
              </span>
              {product.rating && (
                <span className="inline-flex items-center gap-1 font-mono text-mono-md text-light-on-surface-variant" aria-label={`Ocena ${product.rating} od 5`}>
                  <Star size={14} className="fill-gold text-gold" aria-hidden />
                  {product.rating.toFixed(1)}
                </span>
              )}
            </div>
          </div>

          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">{product.description}</p>

          <dl className="grid grid-cols-2 gap-gutter-md border-y border-light-outline-variant py-gutter-md">
            <div>
              <dt className="font-label text-label-sm uppercase text-light-outline">Kategorija</dt>
              <dd className="font-body text-body-md mt-1">{product.category}</dd>
            </div>
            <div>
              <dt className="font-label text-label-sm uppercase text-light-outline">Porodica · Intenzitet</dt>
              <dd className="font-body text-body-md mt-1">{familyLabel[product.family]} · {intensityLabel[product.intensity]}</dd>
            </div>
          </dl>

          <div>
            <h2 className="font-headline text-headline-sm mb-gutter-sm">Mirisne note</h2>
            <dl className="border border-light-outline-variant rounded-sm bg-light-surface-container-lowest px-gutter-lg">
              <NoteRow title="Gornje" notes={product.fragranceNotes.top} />
              <NoteRow title="Srednje" notes={product.fragranceNotes.heart} />
              <NoteRow title="Baza" notes={product.fragranceNotes.base} />
            </dl>
          </div>

          <div className="flex flex-col gap-gutter-md pt-gutter-sm">
            <div className="flex flex-wrap items-center gap-gutter-lg">
              <QuantitySelector value={qty} onChange={setQty} />
              <span className="font-body text-body-md text-light-on-surface-variant">
                Ukupno: <span className="font-mono tabular-nums text-light-on-surface">{formatPrice(product.price * qty)}</span>
              </span>
            </div>
            <div className="flex flex-wrap gap-gutter-md">
              <AddToCartButton slug={product.slug} quantity={qty} className="flex-1 sm:flex-none" />
              <Link href="/cart" className={btnSecondary}>Pogledaj korpu</Link>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant">Maksimalno {MAX_QTY} komada po proizvodu. Demonstracija — plaćanje ne postoji.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
