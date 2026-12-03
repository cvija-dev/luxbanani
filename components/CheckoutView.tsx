"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CheckoutForm } from "@/components/CheckoutForm";
import { OrderSummary } from "@/components/OrderSummary";
import { useCart } from "@/context/CartContext";
import { generateOrderNumber } from "@/lib/format";
import { saveOrder } from "@/lib/orderStore";
import { btnPrimary } from "@/lib/styles";
import type { CheckoutValues } from "@/lib/validation";
import type { OrderLine } from "@/types/cart";

export function CheckoutView() {
  const router = useRouter();
  const { items, total, hydrated, clearCart } = useCart();
  const [placing, setPlacing] = useState(false);

  if (!hydrated) {
    return <div className="py-section text-center font-label text-label-sm uppercase text-light-secondary" role="status">Učitavanje…</div>;
  }

  if (items.length === 0 && !placing) {
    return (
      <div className="flex flex-col items-center text-center gap-gutter-lg py-section border border-light-outline-variant rounded-sm bg-light-surface-container-lowest">
        <h2 className="font-headline text-headline-lg">Nema šta da se poruči</h2>
        <p className="font-body text-body-lg text-light-on-surface-variant px-5">Vaša korpa je prazna. Dodajte parfem pre nego što nastavite.</p>
        <Link href="/shop" className={btnPrimary}>Nastavi kupovinu</Link>
      </div>
    );
  }

  const lines: OrderLine[] = items.map((i) => ({
    slug: i.product.slug,
    name: i.product.name,
    brand: i.product.brand,
    image: i.product.image,
    imageAlt: i.product.imageAlt,
    unitPrice: i.product.price,
    quantity: i.quantity,
  }));

  function place(values: CheckoutValues) {
    setPlacing(true);
    // Lični podaci se ne čuvaju nigde — samo ime za pozdrav na potvrdi, u memoriji taba.
    saveOrder({
      orderNumber: generateOrderNumber(),
      placedAt: new Date().toISOString(),
      lines,
      total,
      firstName: values.firstName.trim(),
    });
    clearCart();
    router.push("/order-confirmation");
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
      <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-lg md:p-gutter-xl">
        <h2 className="font-headline text-headline-md mb-gutter-lg">Podaci za dostavu</h2>
        <CheckoutForm onSubmit={place} disabled={placing} />
      </div>
      <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col gap-gutter-md">
        <OrderSummary lines={lines} total={total} />
        <Link href="/cart" className="font-label text-label-sm uppercase underline underline-offset-4 text-light-on-surface-variant hover:text-light-secondary self-start">
          ← Nazad u korpu
        </Link>
      </div>
    </div>
  );
}
