"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { CartItem } from "@/components/CartItem";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";
import { btnPrimary, btnSecondary } from "@/lib/styles";

export function CartView() {
  const { items, itemCount, subtotal, total, hydrated, clearCart } = useCart();

  if (!hydrated) {
    return <div className="py-section text-center font-label text-label-sm uppercase text-light-secondary" role="status">Učitavanje korpe…</div>;
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center text-center gap-gutter-lg py-section border border-light-outline-variant rounded-sm bg-light-surface-container-lowest">
        <ShoppingBag size={40} className="text-gold" aria-hidden />
        <h2 className="font-headline text-headline-lg">Vaša korpa je prazna</h2>
        <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose px-5">
          Još niste dodali nijedan parfem. Istražite kolekcije ili uradite kviz da pronađete svoj potpis.
        </p>
        <div className="flex flex-wrap justify-center gap-gutter-md">
          <Link href="/shop" className={btnPrimary}>Nastavi kupovinu</Link>
          <Link href="/find-your-scent" className={btnSecondary}>Pronađi svoj miris</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
      <section aria-label="Stavke u korpi" className="lg:col-span-8 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm px-gutter-lg md:px-gutter-xl">
        <ul>
          {items.map((item) => (
            <CartItem key={item.product.slug} item={item} />
          ))}
        </ul>
      </section>

      <aside aria-label="Rezime korpe" className="lg:col-span-4 lg:sticky lg:top-28 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
        <h2 className="font-headline text-headline-md">Rezime</h2>
        <dl className="flex flex-col gap-gutter-sm font-body text-body-md">
          <div className="flex justify-between">
            <dt className="text-light-on-surface-variant">Međuzbir ({itemCount} {itemCount === 1 ? "proizvod" : "proizvoda"})</dt>
            <dd className="font-mono tabular-nums">{formatPrice(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-light-on-surface-variant">Dostava</dt>
            <dd className="font-mono tabular-nums">Besplatno (demo)</dd>
          </div>
          <div className="flex justify-between pt-gutter-md border-t border-light-outline-variant text-title-lg">
            <dt className="font-headline">Ukupno</dt>
            <dd className="font-mono tabular-nums">{formatPrice(total)}</dd>
          </div>
        </dl>
        <Link href="/checkout" className={`${btnPrimary} w-full`}>Nastavi na plaćanje</Link>
        <Link href="/shop" className={`${btnSecondary} w-full`}>Nastavi kupovinu</Link>
        <button type="button" onClick={clearCart} className="font-label text-label-sm uppercase text-light-on-surface-variant hover:text-error underline underline-offset-4 self-center">
          Isprazni korpu
        </button>
        <p className="font-body text-body-md text-light-on-surface-variant text-center">Demonstracija: plaćanje ne postoji.</p>
      </aside>
    </div>
  );
}
