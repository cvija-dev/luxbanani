"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { OrderSummary } from "@/components/OrderSummary";
import { loadOrder } from "@/lib/orderStore";
import { btnPrimary, btnSecondary } from "@/lib/styles";
import type { DemoOrder } from "@/types/cart";

export function OrderConfirmation() {
  const [order, setOrder] = useState<DemoOrder | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setOrder(loadOrder());
    setReady(true);
  }, []);

  if (!ready) {
    return <div className="py-section text-center font-label text-label-sm uppercase text-light-secondary" role="status">Učitavanje…</div>;
  }

  if (!order) {
    return (
      <div className="flex flex-col items-center text-center gap-gutter-lg py-section border border-light-outline-variant rounded-sm bg-light-surface-container-lowest">
        <h2 className="font-headline text-headline-lg">Nema nedavne porudžbine</h2>
        <p className="font-body text-body-lg text-light-on-surface-variant px-5 max-w-prose">
          Ova stranica prikazuje potvrdu nakon simulirane porudžbine. Započnite kupovinu da biste je videli.
        </p>
        <Link href="/shop" className={btnPrimary}>Idi u prodavnicu</Link>
      </div>
    );
  }

  const date = new Date(order.placedAt).toLocaleString("sr-Latn-RS", { dateStyle: "long", timeStyle: "short" });

  return (
    <div className="flex flex-col gap-gutter-xl max-w-3xl mx-auto">
      <div className="flex flex-col items-center text-center gap-gutter-md bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-xl md:p-12">
        <CheckCircle2 size={44} className="text-gold" aria-hidden />
        <span className="font-label text-label-sm uppercase text-light-secondary tracking-widest">Demonstracija uspešno završena</span>
        <h1 className="font-display text-display-md-mobile md:text-display-md text-balance">
          {order.firstName ? `Hvala, ${order.firstName}!` : "Hvala vam!"}
        </h1>
        <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
          Vaša demonstraciona porudžbina je uspešno završena. Ovo je samo frontend demonstracija: nije izvršeno nikakvo plaćanje, nijedna porudžbina nije poslata ni obrađena, i nijedan imejl nije poslat.
        </p>
        <div className="mt-gutter-sm border border-gold rounded-sm px-gutter-xl py-gutter-md">
          <p className="font-label text-label-sm uppercase text-light-outline">Broj demo porudžbine</p>
          <p className="font-mono text-title-lg tracking-wider" data-testid="order-number">{order.orderNumber}</p>
          <p className="font-body text-body-md text-light-on-surface-variant mt-1">{date}</p>
        </div>
      </div>

      <OrderSummary lines={order.lines} total={order.total} title="Kupljeni proizvodi" />

      <div className="flex flex-wrap justify-center gap-gutter-md">
        <Link href="/shop" className={btnPrimary}>Nastavi kupovinu</Link>
        <Link href="/" className={btnSecondary}>Nazad na početnu</Link>
      </div>
    </div>
  );
}
